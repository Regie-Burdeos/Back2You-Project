<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Report extends Model
{
    use HasFactory;

    protected $fillable = [
        'type', 'title', 'description', 'category', 'photo_path',
        'event_date', 'place_name', 'latitude', 'longitude',
        'osm_type', 'osm_id', 'private_detail', 'status',
        'precipitation_mm', 'weather_checked_at', 'is_sample',
    ];

    protected $hidden = ['private_detail'];

    protected function casts(): array
    {
        return [
            'precipitation_mm' => 'float',
            'weather_checked_at' => 'datetime',
            'is_sample' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}