<?php

namespace App\Http\Controllers;

use App\Models\ReportMatch;
use App\Notifications\MatchUpdated;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class MatchController extends Controller
{
    // The page listing my matches
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $matches = ReportMatch::with(['lostReport.user:id,name', 'foundReport.user:id,name'])
            ->where(function ($query) use ($userId) {
                $query->whereHas('lostReport', fn ($q) => $q->where('user_id', $userId))
                    ->orWhereHas('foundReport', fn ($q) => $q->where('user_id', $userId));
            })
            ->orderByDesc('score')
            ->get()
            ->map(function ($match) use ($userId) {
                $isOwner = $match->lostReport->user_id === $userId;

                $mine = $isOwner ? $match->lostReport : $match->foundReport;
                $other = $isOwner ? $match->foundReport : $match->lostReport;

                // I may see my own secret detail, never the other person's
                $mine->makeVisible('private_detail');

                // Contact details are loaded only after confirmation
                $contact = $match->status === 'confirmed'
                    ? $other->user()->select('name', 'email')->first()
                    : null;

                return [
                    'id' => $match->id,
                    'score' => $match->score,
                    'status' => $match->status,
                    'role' => $isOwner ? 'owner' : 'finder',
                    'claim_answer' => $match->claim_answer,
                    'mine' => $mine,
                    'other' => $other,
                    'contact' => $contact,
                ];
            });

        return Inertia::render('matches/index', ['matches' => $matches]);
    }

    // The owner of the lost item sends proof
    public function claim(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport', 'foundReport.user']);

        abort_unless($match->lostReport->user_id === $request->user()->id, 403);
        abort_unless(in_array($match->status, ['pending', 'rejected']), 422);

        $data = $request->validate([
            'claim_answer' => 'required|string|min:3|max:500',
        ]);

        $match->update([
            'status' => 'claimed',
            'claim_answer' => $data['claim_answer'],
            'claimed_at' => now(),
        ]);

        $match->foundReport->user->notify(new MatchUpdated(
            $match,
            "Someone says the item you found (\"{$match->foundReport->title}\") is theirs. Please check their answer.",
        ));

        return back();
    }

    // The finder accepts the proof
    public function confirm(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport.user', 'foundReport']);

        abort_unless($match->foundReport->user_id === $request->user()->id, 403);
        abort_unless($match->status === 'claimed', 422);

        DB::transaction(function () use ($match) {
            $match->update(['status' => 'confirmed']);

            $match->lostReport->update(['status' => 'returned']);
            $match->foundReport->update(['status' => 'returned']);

            // Remove the other suggestions for these two reports
            ReportMatch::where('id', '!=', $match->id)
                ->where(function ($query) use ($match) {
                    $query->where('lost_report_id', $match->lost_report_id)
                        ->orWhere('found_report_id', $match->found_report_id);
                })
                ->delete();
        });

        $match->lostReport->user->notify(new MatchUpdated(
            $match,
            "Good news! The finder confirmed your item: \"{$match->lostReport->title}\". Open Matches to see their contact details.",
        ));

        return back();
    }

    // The finder does not accept the proof
    public function reject(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport.user', 'foundReport']);

        abort_unless($match->foundReport->user_id === $request->user()->id, 403);
        abort_unless($match->status === 'claimed', 422);

        $match->update(['status' => 'rejected']);

        $match->lostReport->user->notify(new MatchUpdated(
            $match,
            "The finder could not verify your answer for \"{$match->lostReport->title}\". You can try again with more details.",
        ));

        return back();
    }
}