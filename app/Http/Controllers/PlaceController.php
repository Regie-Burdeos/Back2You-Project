<?php

namespace App\Http\Controllers;

use App\Models\Place;
use App\Services\NominatimService;
use Illuminate\Http\Request;

class PlaceController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->query('search', ''));

        $places = Place::query()
            ->when($search !== '', function ($query) use ($search) {
                $safe = addcslashes($search, '%_\\');
                $query->where('name', 'ilike', "%{$safe}%");
            })
            ->orderBy('name')
            ->limit(50)
            ->get(['id', 'name', 'category', 'latitude', 'longitude', 'osm_type', 'osm_id']);

        return response()->json($places);
    }

    public function search(Request $request, NominatimService $nominatim)
    {
        $data = $request->validate([
            'q' => 'required|string|min:3|max:100',
        ]);

        return response()->json($nominatim->search($data['q']));
    }
}