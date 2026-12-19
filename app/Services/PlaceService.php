<?php

namespace App\Services;

use App\Models\Place;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PlaceService
{
    private const ENDPOINTS = [
        'https://overpass-api.de/api/interpreter',
        'https://overpass.private.coffee/api/interpreter',
    ];

    private const BOUNDS = '8.9521560,125.5947767,8.9596368,125.5995253';
    private const CACHE_KEY = 'places:last_import';
    private const CACHE_DAYS = 7;

    public function isFresh(): bool
    {
        return Cache::has(self::CACHE_KEY);
    }

    public function import(): ?int
    {
        $elements = $this->fetch();

        if ($elements === null) {
            return null;
        }

        $count = 0;
        $importedNames = [];

        foreach ($elements as $element) {
            $tags = $element['tags'] ?? [];
            $name = trim($tags['name'] ?? '');

            if ($name === '' || ($tags['amenity'] ?? null) === 'university') {
                continue;
            }

            $lat = $element['center']['lat'] ?? $element['lat'] ?? null;
            $lon = $element['center']['lon'] ?? $element['lon'] ?? null;

            Place::updateOrCreate(
                ['osm_type' => $element['type'], 'osm_id' => $element['id']],
                [
                    'name' => $name,
                    'category' => isset($tags['building']) ? 'building' : ($tags['amenity'] ?? null),
                    'latitude' => $lat,
                    'longitude' => $lon,
                    'source' => 'osm',
                ],
            );

            $importedNames[] = strtolower($name);
            $count++;
        }

        Place::where('source', 'seed')
            ->get()
            ->filter(fn ($place) => in_array(strtolower($place->name), $importedNames))
            ->each->delete();

        Cache::put(self::CACHE_KEY, now()->toDateTimeString(), now()->addDays(self::CACHE_DAYS));

        return $count;
    }

    private function fetch(): ?array
    {
        $bounds = self::BOUNDS;

        $query = "[out:json][timeout:25];(way[\"building\"][\"name\"]({$bounds});way[\"amenity\"][\"name\"]({$bounds});node[\"amenity\"][\"name\"]({$bounds}););out center tags;";

        foreach (self::ENDPOINTS as $url) {
            try {
                $response = Http::asForm()
                    ->timeout(30)
                    ->withUserAgent('Back2You/1.0 (student project, Caraga State University)')
                    ->withHeaders(['Accept' => '*/*'])
                    ->post($url, ['data' => $query]);

                if ($response->successful() && is_array($response->json('elements'))) {
                    return $response->json('elements');
                }

                Log::warning("Overpass answered {$response->status()} at {$url}: " . substr($response->body(), 0, 300));
            } catch (\Throwable $e) {
                Log::warning("Overpass failed at {$url}: " . $e->getMessage());
            }
        }

        return null;
    }
}