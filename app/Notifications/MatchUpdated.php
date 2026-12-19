<?php

namespace App\Notifications;

use App\Models\ReportMatch;
use Illuminate\Notifications\Notification;

class MatchUpdated extends Notification
{
    public function __construct(
        public ReportMatch $match,
        public string $text,
    ) {}

    public function via(object $notifiable): array
    {
        return ['database'];
    }

    public function toArray(object $notifiable): array
    {
        return [
            'match_id' => $this->match->id,
            'message' => $this->text,
        ];
    }
}