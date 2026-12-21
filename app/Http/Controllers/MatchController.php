<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Models\ReportMatch;
use App\Notifications\MatchUpdated;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class MatchController extends Controller
{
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

                $mine->makeVisible('private_detail');

                $contact = $match->status === 'confirmed'
                    ? $other->user()->select('name', 'email')->first()
                    : null;

                return [
                    'id' => $match->id,
                    'score' => $match->score,
                    'status' => $match->status,
                    'role' => $isOwner ? 'owner' : 'finder',
                    'claimed_by' => $match->claimed_by,
                    'claim_answer' => $match->claim_answer,
                    'returned_at' => $match->returned_at,
                    'found_place' => $match->foundReport->place_name,
                    'mine' => $mine,
                    'other' => $other,
                    'contact' => $contact,
                ];
            });

        return Inertia::render('matches/index', ['matches' => $matches]);
    }

    public function claim(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport.user', 'foundReport.user']);

        $userId = $request->user()->id;
        $isOwner = $match->lostReport->user_id === $userId;
        $isFinder = $match->foundReport->user_id === $userId;

        abort_unless($isOwner || $isFinder, 403);
        abort_unless(in_array($match->status, ['pending', 'rejected']), 422);

        $claimedBy = $isOwner ? 'owner' : 'finder';

        abort_if($match->status === 'rejected' && $match->claimed_by !== $claimedBy, 422);

        $data = $request->validate([
            'claim_answer' => 'required|string|min:10|max:500',
        ]);

        $match->update([
            'status' => 'claimed',
            'claim_answer' => $data['claim_answer'],
            'claimed_at' => now(),
            'claimed_by' => $claimedBy,
        ]);

        $this->notifyVerifier($match);

        return back();
    }

    public function claimReport(Request $request, Report $report)
    {
        $user = $request->user();

        abort_unless($report->status === 'open', 422);
        abort_if($report->user_id === $user->id, 403);

        $ownType = $report->type === 'found' ? 'lost' : 'found';

        $data = $request->validate([
            'my_report_id' => [
                'required',
                'integer',
                Rule::exists('reports', 'id')->where(
                    fn ($query) => $query
                        ->where('user_id', $user->id)
                        ->where('type', $ownType)
                        ->where('status', 'open'),
                ),
            ],
            'claim_answer' => 'required|string|min:10|max:500',
        ]);

        $claimedBy = $report->type === 'found' ? 'owner' : 'finder';
        $lostId = $report->type === 'found' ? $data['my_report_id'] : $report->id;
        $foundId = $report->type === 'found' ? $report->id : $data['my_report_id'];

        $match = ReportMatch::firstOrNew([
            'lost_report_id' => $lostId,
            'found_report_id' => $foundId,
        ]);

        abort_if($match->exists && ! in_array($match->status, ['pending', 'rejected']), 422);
        abort_if($match->exists && $match->status === 'rejected' && $match->claimed_by !== $claimedBy, 422);

        if (! $match->exists) {
            $match->score = 0;
        }

        $match->fill([
            'status' => 'claimed',
            'claim_answer' => $data['claim_answer'],
            'claimed_at' => now(),
            'claimed_by' => $claimedBy,
        ])->save();

        $match->load(['lostReport.user', 'foundReport.user']);

        $this->notifyVerifier($match);

        return back();
    }

    public function confirm(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport.user', 'foundReport.user']);

        abort_unless($this->verifierReport($match)->user_id === $request->user()->id, 403);
        abort_unless($match->status === 'claimed', 422);

        DB::transaction(function () use ($match) {
            $match->update(['status' => 'confirmed']);

            ReportMatch::where('id', '!=', $match->id)
                ->where(function ($query) use ($match) {
                    $query->where('lost_report_id', $match->lost_report_id)
                        ->orWhere('found_report_id', $match->found_report_id);
                })
                ->delete();
        });

        $this->claimerReport($match)->user->notify(new MatchUpdated(
            $match,
            "Good news! Your message about \"{$this->claimerReport($match)->title}\" was confirmed. Open Matches to see their contact details and arrange a meetup in a public place.",
        ));

        return back();
    }

    public function reject(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport.user', 'foundReport.user']);

        abort_unless($this->verifierReport($match)->user_id === $request->user()->id, 403);
        abort_unless($match->status === 'claimed', 422);

        $match->update(['status' => 'rejected']);

        $this->claimerReport($match)->user->notify(new MatchUpdated(
            $match,
            "Your message about \"{$this->claimerReport($match)->title}\" could not be verified. You can try again with more details.",
        ));

        return back();
    }

    public function returned(Request $request, ReportMatch $match)
    {
        $match->load(['lostReport.user', 'foundReport.user']);

        $userId = $request->user()->id;
        $isOwner = $match->lostReport->user_id === $userId;
        $isFinder = $match->foundReport->user_id === $userId;

        abort_unless($isOwner || $isFinder, 403);
        abort_unless($match->status === 'confirmed' && $match->returned_at === null, 422);

        DB::transaction(function () use ($match) {
            $match->timestamps = false;
            $match->update(['returned_at' => now()]);

            $match->lostReport->update(['status' => 'returned']);
            $match->foundReport->update(['status' => 'returned']);
        });

        $other = $isOwner ? $match->foundReport->user : $match->lostReport->user;

        $other->notify(new MatchUpdated(
            $match,
            "The handover for \"{$match->lostReport->title}\" was marked as returned. Thank you for using Back2You!",
        ));

        return back();
    }

    private function claimerReport(ReportMatch $match): Report
    {
        return $match->claimed_by === 'finder' ? $match->foundReport : $match->lostReport;
    }

    private function verifierReport(ReportMatch $match): Report
    {
        return $match->claimed_by === 'finder' ? $match->lostReport : $match->foundReport;
    }

    private function notifyVerifier(ReportMatch $match): void
    {
        $verifier = $this->verifierReport($match);

        $message = $match->claimed_by === 'finder'
            ? "Someone says they found your lost item (\"{$verifier->title}\"). Please check their message against your secret detail."
            : "Someone says the item you found (\"{$verifier->title}\") is theirs. Please check their answer.";

        $verifier->user->notify(new MatchUpdated($match, $message));
    }
}