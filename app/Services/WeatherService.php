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

    public function rainfallFor(string $date, ?float $lat = null, ?float $lon = null): ?float
    {
        $lat = $lat ?? self::CAMPUS_LAT;
        $lon = $lon ?? self::CAMPUS_LON;

        $key = 'rain:' . $date . ':' . round($lat, 2) . ':' . round($lon, 2);

        $saved = Cache::get($key);
        if ($saved !== null) {
            return (float) $saved;
        }

        try {
            $response = Http::timeout(3)
                ->retry(2, 100)
                ->withUserAgent('Back2You/1.0 (student project, Caraga State University)')
                ->get('https://archive-api.open-meteo.com/v1/archive', [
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
}