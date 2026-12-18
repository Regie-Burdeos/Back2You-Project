<?php

namespace App\Notifications;

use App\Models\Report;
use App\Models\ReportMatch;
use Illuminate\Notifications\Notification;

class PossibleMatchFound extends Notification
{
    public function __construct(
        public ReportMatch $match,
        public Report $myReport,
    ) {}

    // Where to send it: save it in the database
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    // What gets saved
    public function toArray(object $notifiable): array
    {
        $message = $this->myReport->type === 'lost'
            ? "Someone may have found your lost item: \"{$this->myReport->title}\"."
            : "Someone may have lost an item similar to the one you found: \"{$this->myReport->title}\".";

        return [
            'match_id' => $this->match->id,
            'message' => $message,
        ];
    }
}