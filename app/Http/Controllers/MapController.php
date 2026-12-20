<?php

namespace App\Http\Controllers;

use App\Models\Report;
use Inertia\Inertia;

class MapController extends Controller
{
    public function index()
    {
        $pins = Report::query()
            ->whereNotNull('latitude')
            ->whereNotNull('longitude')
            ->latest()
            ->limit(500)
            ->get([
                'id',
                'type',
                'title',
                'category',
                'place_name',
                'latitude',
                'longitude',
                'status',
                'event_date',
            ]);

        return Inertia::render('map', ['pins' => $pins]);
    }
}