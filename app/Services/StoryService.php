<?php

namespace App\Services;

use App\Models\Report;
use App\Models\ReportMatch;
use Illuminate\Support\Facades\Cache;

class StoryService
{
    private const CACHE_MINUTES = 5;

    public function build(int $days = 60): array
    {
        return Cache::remember(
            "story:{$days}",
            now()->addMinutes(self::CACHE_MINUTES),
            fn () => $this->compute($days),
        );
    }

    private function compute(int $days): array
    {
        $since = now()->subDays($days)->toDateString();
        $base = Report::query()->where('event_date', '>=', $since);

        return [
            'generated_at' => now()->toIso8601String(),
            'window_days' => $days,
            'order' => ['days', 'places', 'things', 'back_home'],
            'weather_levels' => [
                'dry' => 'under 1 mm',
                'rainy' => '1 mm to under 10 mm',
                'heavy_rain' => '10 mm or more',
            ],
            'summary' => $this->summary($base),
            'days' => $this->days($base),
            'places' => $this->places($base),
            'things' => $this->things($base),
            'back_home' => $this->backHome($base),
            'credits' => [
                ['name' => 'Open-Meteo.com', 'url' => 'https://open-meteo.com/', 'used_for' => 'Weather'],
                ['name' => 'OpenStreetMap contributors', 'url' => 'https://www.openstreetmap.org/copyright', 'used_for' => 'Places and map'],
            ],
        ];
    }

        private function summary($base): array
    {
        return [
            'reports' => (clone $base)->count(),
            'lost' => (clone $base)->where('type', 'lost')->count(),
            'found' => (clone $base)->where('type', 'found')->count(),
            'with_weather' => (clone $base)->whereNotNull('precipitation_mm')->count(),
            'sample' => (clone $base)->where('is_sample', true)->count(),
        ];
    }

    private function days($base): array
    {
        return (clone $base)
            ->selectRaw("event_date, count(*) as total, sum(case when type = 'lost' then 1 else 0 end) as lost, sum(case when type = 'found' then 1 else 0 end) as found, max(precipitation_mm) as rain")
            ->groupBy('event_date')
            ->orderBy('event_date')
            ->get()
            ->map(function ($row) {
                $rain = $row->rain !== null ? (float) $row->rain : null;

                return [
                    'date' => substr((string) $row->event_date, 0, 10),
                    'total' => (int) $row->total,
                    'lost' => (int) $row->lost,
                    'found' => (int) $row->found,
                    'rain_mm' => $rain,
                    'weather' => $this->level($rain),
                ];
            })
            ->values()
            ->all();
    }

    private function places($base): array
    {
        return (clone $base)
            ->selectRaw('place_name, count(*) as total, avg(latitude) as latitude, avg(longitude) as longitude')
            ->groupBy('place_name')
            ->orderByDesc('total')
            ->orderBy('place_name')
            ->limit(10)
            ->get()
            ->map(fn ($row) => [
                'place' => $row->place_name,
                'total' => (int) $row->total,
                'latitude' => $row->latitude !== null ? (float) $row->latitude : null,
                'longitude' => $row->longitude !== null ? (float) $row->longitude : null,
            ])
            ->values()
            ->all();
    }

    private function things($base): array
    {
        return (clone $base)
            ->selectRaw("category, count(*) as total, sum(case when precipitation_mm < 1 then 1 else 0 end) as dry, sum(case when precipitation_mm >= 1 and precipitation_mm < 10 then 1 else 0 end) as rainy, sum(case when precipitation_mm >= 10 then 1 else 0 end) as heavy_rain, sum(case when precipitation_mm is null then 1 else 0 end) as unknown_weather")
            ->groupBy('category')
            ->orderByDesc('total')
            ->orderBy('category')
            ->get()
            ->map(fn ($row) => [
                'category' => $row->category,
                'total' => (int) $row->total,
                'dry' => (int) $row->dry,
                'rainy' => (int) $row->rainy,
                'heavy_rain' => (int) $row->heavy_rain,
                'unknown_weather' => (int) $row->unknown_weather,
            ])
            ->values()
            ->all();
    }

    private function backHome($base): array
    {
        $lost = (clone $base)->where('type', 'lost')->count();
        $lostReturned = (clone $base)->where('type', 'lost')->where('status', 'returned')->count();

        $hours = ReportMatch::query()
            ->where('status', 'confirmed')
            ->selectRaw('avg(extract(epoch from (updated_at - created_at)) / 3600) as hours')
            ->value('hours');

        return [
            'lost_reports' => $lost,
            'lost_returned' => $lostReturned,
            'return_rate_percent' => $lost > 0 ? round($lostReturned / $lost * 100, 1) : 0,
            'confirmed_matches' => ReportMatch::where('status', 'confirmed')->count(),
            'average_hours_to_confirm' => $hours !== null ? round((float) $hours, 1) : null,
        ];
    }

    private function level(?float $mm): string
    {
        if ($mm === null) {
            return 'unknown';
        }

        if ($mm < 1) {
            return 'dry';
        }

        if ($mm < 10) {
            return 'rainy';
        }

        return 'heavy_rain';
    }
}