<?php

namespace App\Services;

use App\Models\Report;
use App\Models\ReportMatch;
use App\Notifications\PossibleMatchFound;
use Illuminate\Support\Carbon;

class MatchFinder{
    // Minimum score (out of 100) to count as a possible match
    private const THRESHOLD = 60;

    private const STOP_WORDS = [
        'the', 'and', 'with', 'for', 'lost', 'found', 'item',
        'sa', 'ang', 'ng', 'na', 'mga', 'ako', 'ko', 'nga', 'may',
        'nakita', 'nawala',
    ];

    // Looks for matches for one report and saves them
    public function findFor(Report $report): void{
        if ($report->status !== 'open') {
            return;
        }

        $opposite = $report->type === 'lost' ? 'found' : 'lost';

        $candidates = Report::where('type', $opposite)
            ->where('status', 'open')
            ->where('category', $report->category)
            ->where('user_id', '!=', $report->user_id)
            ->get();

        foreach ($candidates as $other) {
            [$lost, $found] = $report->type === 'lost'
                ? [$report, $other]
                : [$other, $report];

            $score = $this->score($lost, $found);

            if ($score >= self::THRESHOLD) {
                $match = ReportMatch::updateOrCreate(
                    ['lost_report_id' => $lost->id, 'found_report_id' => $found->id],
                    ['score' => $score],
                );

                // Only notify when the match is brand new
                if ($match->wasRecentlyCreated) {
                    $lost->user->notify(new PossibleMatchFound($match, $lost));
                    $found->user->notify(new PossibleMatchFound($match, $found));
                }
            }
        }
    }

    private function score(Report $lost, Report $found): int{
        $score = 40; 

        $score += 30 * $this->overlap(
            $this->words($lost->title . ' ' . $lost->description),
            $this->words($found->title . ' ' . $found->description),
        );

        $score += $this->placeScore($lost, $found);

        $days = abs(Carbon::parse($lost->event_date)->diffInDays(Carbon::parse($found->event_date)));
        if ($days <= 1) {
            $score += 15;
        } elseif ($days <= 3) {
            $score += 10;
        } elseif ($days <= 7) {
            $score += 5;
        }

        return (int) round($score);
    }

    private function placeScore(Report $a, Report $b): float{
        if ($a->latitude !== null && $b->latitude !== null) {
            $km = $this->distanceKm(
                (float) $a->latitude, (float) $a->longitude,
                (float) $b->latitude, (float) $b->longitude,
            );

            return match (true) {
                $km <= 0.2 => 15,
                $km <= 1 => 10,
                $km <= 3 => 5,
                default => 0,
            };
        }

        // Otherwise compare the words in the place names
        return 15 * $this->overlap($this->words($a->place_name), $this->words($b->place_name),);
    }

    private function words(string $text): array{
        $words = preg_split('/[^a-z0-9]+/', strtolower($text), -1, PREG_SPLIT_NO_EMPTY);
        $words = array_filter($words, fn ($w) => strlen($w) >= 3);

        return array_values(array_unique(array_diff($words, self::STOP_WORDS)));
    }

    private function overlap(array $a, array $b): float{
        if (count($a) === 0 || count($b) === 0) {
            return 0;
        }

        return count(array_intersect($a, $b)) / min(count($a), count($b));
    }

    private function distanceKm(float $lat1, float $lon1, float $lat2, float $lon2): float{
        $dLat = deg2rad($lat2 - $lat1);
        $dLon = deg2rad($lon2 - $lon1);

        $a = sin($dLat / 2) ** 2
            + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * sin($dLon / 2) ** 2;

        return 2 * 6371 * asin(sqrt($a));
    }
}