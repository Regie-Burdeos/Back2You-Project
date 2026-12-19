<?php

namespace App\Console\Commands;

use App\Models\Report;
use App\Services\StoryService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class MeasurePerformance extends Command
{
    protected $signature = 'perf:measure {--runs=5}';

    protected $description = 'Measure how long the main pages take to load';

    public function handle(StoryService $story): int
    {
        $runs = max(1, (int) $this->option('runs'));

        $this->info('Reports in the database: ' . Report::count());
        $this->info("Each test runs {$runs} times. The time is the average in milliseconds.");

        $rows = [];

        $rows[] = $this->measure('Report list: all rows, one query per user (slow)', $runs, function () {
            Report::all()->each(fn ($report) => $report->user->name);
        });

        $rows[] = $this->measure('Report list: 12 per page, users loaded together (fast)', $runs, function () {
            Report::with('user:id,name')->latest()->orderByDesc('id')->paginate(12)->items();
        });

        $rows[] = $this->measure('Report list: filtered by type, status and category', $runs, function () {
            Report::where('type', 'lost')
                ->where('status', 'open')
                ->where('category', 'Wallet')
                ->latest()
                ->limit(12)
                ->get();
        });

        $rows[] = $this->measure('Story data: calculated fresh', $runs, function () use ($story) {
            Cache::forget('story:60');
            $story->build(60);
        });

        $story->build(60);

        $rows[] = $this->measure('Story data: from cache', $runs, function () use ($story) {
            $story->build(60);
        });

        $this->table(['Test', 'Average (ms)', 'Database queries'], $rows);

        return self::SUCCESS;
    }

    private function measure(string $name, int $runs, callable $work): array
    {
        $total = 0.0;
        $queries = 0;

        for ($i = 0; $i < $runs; $i++) {
            DB::flushQueryLog();
            DB::enableQueryLog();

            $start = hrtime(true);
            $work();
            $total += (hrtime(true) - $start) / 1e6;

            $queries = count(DB::getQueryLog());
        }

        DB::disableQueryLog();

        return [$name, number_format($total / $runs, 1), $queries];
    }
}