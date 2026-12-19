<?php

namespace App\Services;

use App\Models\Report;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WeatherService
{
    private const CAMPUS_LAT = 8.957155;
    private const CAMPUS_LON = 125.597801;
    private const CACHE_DAYS = 30;
    private const URL = 'https://archive-api.open-meteo.com/v1/archive';
    private const AGENT = 'Back2You/1.0 (student project, Caraga State University)';

    public function rainfallFor(string $date, ?float $lat = null, ?float $lon = null): ?float
    {
        $lat = $lat ?? self::CAMPUS_LAT;
        $lon = $lon ?? self::CAMPUS_LON;

        $key = $this->cacheKey($date, $lat, $lon);

        $saved = Cache::get($key);
        if ($saved !== null) {
            return (float) $saved;
        }

        try {
            $response = Http::timeout(3)
                ->retry(2, 100)
                ->withUserAgent(self::AGENT)
                ->get(self::URL, [
                    'latitude' => $lat,
                    'longitude' => $lon,
                    'start_date' => $date,
                    'end_date' => $date,
                    'daily' => 'precipitation_sum',
                    'timezone' => 'Asia/Manila',
                ]);

            if ($response->successful()) {
                $rain = $response->json('daily.precipitation_sum.0');

                if ($rain !== null) {
                    Cache::put($key, $rain, now()->addDays(self::CACHE_DAYS));

                    return (float) $rain;
                }
            }
        } catch (\Throwable $e) {
            Log::warning('Weather lookup failed: ' . $e->getMessage());
        }

        return null;
    }

    public function rainfallRange(string $start, string $end): array
    {
        try {
            $response = Http::timeout(10)
                ->retry(2, 200)
                ->withUserAgent(self::AGENT)
                ->get(self::URL, [
                    'latitude' => self::CAMPUS_LAT,
                    'longitude' => self::CAMPUS_LON,
                    'start_date' => $start,
                    'end_date' => $end,
                    'daily' => 'precipitation_sum',
                    'timezone' => 'Asia/Manila',
                ]);

            if ($response->successful()) {
                $dates = $response->json('daily.time') ?? [];
                $values = $response->json('daily.precipitation_sum') ?? [];
                $result = [];

                foreach ($dates as $index => $date) {
                    $rain = $values[$index] ?? null;

                    if ($rain !== null) {
                        $result[$date] = (float) $rain;

                        Cache::put(
                            $this->cacheKey($date, self::CAMPUS_LAT, self::CAMPUS_LON),
                            $rain,
                            now()->addDays(self::CACHE_DAYS),
                        );
                    }
                }

                return $result;
            }
        } catch (\Throwable $e) {
            Log::warning('Weather range lookup failed: ' . $e->getMessage());
        }

        return [];
    }

    public function fillMissing(): int
    {
        $filled = 0;

        foreach (Report::whereNull('precipitation_mm')->get() as $report) {
            $rain = $this->rainfallFor(
                Carbon::parse($report->event_date)->toDateString(),
                $report->latitude !== null ? (float) $report->latitude : null,
                $report->longitude !== null ? (float) $report->longitude : null,
            );

            $report->update([
                'precipitation_mm' => $rain,
                'weather_checked_at' => now(),
            ]);

            if ($rain !== null) {
                $filled++;
            }
        }

        return $filled;
    }

    private function cacheKey(string $date, float $lat, float $lon): string
    {
        return 'rain:' . $date . ':' . round($lat, 2) . ':' . round($lon, 2);
    }
}