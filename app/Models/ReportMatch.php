<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReportMatch extends Model
{
    protected $fillable = [
        'lost_report_id',
        'claimed_by',
        'found_report_id',
        'score',
        'status',
        'claim_answer',
        'claimed_at',
        'returned_at',
    ];

    protected function casts(): array
    {
        return [
            'claimed_at' => 'datetime',
            'returned_at' => 'datetime',
        ];
    }

    public function lostReport(): BelongsTo
    {
        return $this->belongsTo(Report::class, 'lost_report_id');
    }

    public function foundReport(): BelongsTo
    {
        return $this->belongsTo(Report::class, 'found_report_id');
    }
}