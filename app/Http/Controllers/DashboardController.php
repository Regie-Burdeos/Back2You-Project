<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Models\ReportMatch;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $userId = $user->id;

        $mine = Report::where('user_id', $userId);

        $matches = ReportMatch::where(function ($query) use ($userId) {
            $query->whereHas('lostReport', fn ($q) => $q->where('user_id', $userId))
                ->orWhereHas('foundReport', fn ($q) => $q->where('user_id', $userId));
        });

        return Inertia::render('dashboard', [
            'stats' => [
                'my_reports' => (clone $mine)->count(),
                'my_lost' => (clone $mine)->where('type', 'lost')->count(),
                'my_found' => (clone $mine)->where('type', 'found')->count(),
                'my_open' => (clone $mine)->where('status', 'open')->count(),
                'my_returned' => (clone $mine)->where('status', 'returned')->count(),
                'matches_waiting' => (clone $matches)->whereIn('status', ['pending', 'claimed'])->count(),
                'matches_confirmed' => (clone $matches)->where('status', 'confirmed')->count(),
                'unread_notifications' => $user->unreadNotifications()->count(),
            ],
            'recent_reports' => (clone $mine)
                ->latest()
                ->orderByDesc('id')
                ->limit(5)
                ->get(['id', 'type', 'title', 'status', 'event_date']),
            'community' => [
                'open_reports' => Report::where('status', 'open')->count(),
                'returned_reports' => Report::where('status', 'returned')->count(),
            ],
        ]);
    }
}