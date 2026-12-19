<?php

namespace App\Services;

use App\Models\Place;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class NominatimService
{
    private const URL = 'https://nominatim.openstreetmap.org/search';
    private const CACHE_HOURS = 24;

    public function search(string $query): array
    {
        $query = trim($query);
        $key = 'nominatim:' . md5(mb_strtolower($query));

        $cached = Cache::get($key);
        if ($cached !== null) {
            return ['source' => 'cache', 'notice' => null, 'results' => $cached];
        }

        if (! Cache::add('nominatim:throttle', 1, 1)) {
            return $this->fallback($query, 'Online search is busy. Showing saved campus places.');
        }

        try {
            $response = Http::timeout(5)
                ->withUserAgent('Back2You/1.0 (student project, Caraga State University)')
                ->get(self::URL, [
                    'q' => $query,
                    'format' => 'jsonv2',
                    'limit' => 8,
                    'countrycodes' => 'ph',
                    'viewbox' => '125.50,9.05,125.70,8.85',
                ]);

            if ($response->successful() && is_array($response->json())) {
                $results = collect($response->json())
                    ->map(function ($item) {
                        $name = trim($item['name'] ?? '') ?: trim(explode(',', $item['display_name'] ?? '')[0]);

                        return [
                            'name' => $name,
                            'display_name' => $item['display_name'] ?? $name,
                            'latitude' => (float) $item['lat'],
                            'longitude' => (float) $item['lon'],
                            'osm_type' => $item['osm_type'] ?? null,
                            'osm_id' => $item['osm_id'] ?? null,
                            'place_id' => null,
                        ];
                    })
                    ->values()
                    ->all();

                Cache::put($key, $results, now()->addHours(self::CACHE_HOURS));

                return ['source' => 'nominatim', 'notice' => null, 'results' => $results];
            }

            Log::warning("Nominatim answered {$response->status()}");
        } catch (\Throwable $e) {
            Log::warning('Nominatim failed: ' . $e->getMessage());
        }

        return $this->fallback($query, 'Online search is not available. Showing saved campus places.');
    }

    private function fallback(string $query, string $notice): array
    {
        $safe = addcslashes($query, '%_\\');

        $results = Place::where('name', 'ilike', "%{$safe}%")
            ->orderBy('name')
            ->limit(8)
            ->get()
            ->map(fn ($place) => [
                'name' => $place->name,
                'display_name' => $place->name,
                'latitude' => $place->latitude,
                'longitude' => $place->longitude,
                'osm_type' => $place->osm_type,
                'osm_id' => $place->osm_id,
                'place_id' => $place->id,
            ])
            ->values()
            ->all();

        return ['source' => 'saved', 'notice' => $notice, 'results' => $results];
    }
}