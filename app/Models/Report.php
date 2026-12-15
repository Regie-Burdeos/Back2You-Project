<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Report extends Model{
    protected $fillable = [
        'type', 'title', 'description', 'category', 'photo_path',
        'event_date', 'place_name', 'latitude', 'longitude',
        'osm_type', 'osm_id', 'private_detail', 'status',
    ];

    protected $hidden = ['private_detail'];

    // Each report belongs to one student
    public function user(): BelongsTo{
        return $this->belongsTo(User::class);
    }
}