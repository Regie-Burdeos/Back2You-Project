<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class NotificationController extends Controller{
    public function index(Request $request){
        $user = $request->user();

        $notifications = $user->notifications()
            ->latest()
            ->take(50)
            ->get()
            ->map(fn ($n) => [
                'id' => $n->id,
                'message' => $n->data['message'],
                'read' => $n->read_at !== null,
                'when' => $n->created_at->diffForHumans(),
            ]);

        // Opening the page marks everything as read
        $user->unreadNotifications->markAsRead();

        return Inertia::render('notifications/index', ['notifications' => $notifications,]);
    }
}