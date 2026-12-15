<?php

namespace App\Http\Controllers;

use App\Models\ReportMatch;
use Illuminate\Http\Request;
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
                $isMineLost = $match->lostReport->user_id === $userId;

                return [
                    'id' => $match->id,
                    'score' => $match->score,
                    'status' => $match->status,
                    'mine' => $isMineLost ? $match->lostReport : $match->foundReport,
                    'other' => $isMineLost ? $match->foundReport : $match->lostReport,
                ];
            });

        return Inertia::render('matches/index', ['matches' => $matches]);
    }
}