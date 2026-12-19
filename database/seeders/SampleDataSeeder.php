<?php

namespace Database\Seeders;

use App\Models\Place;
use App\Models\Report;
use App\Models\ReportMatch;
use App\Models\User;
use App\Services\WeatherService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class SampleDataSeeder extends Seeder
{
    private const EMAIL_DOMAIN = '@sample.back2you.test';

    private array $items = [
        'Wallet' => ['Black wallet', 'Brown leather wallet', 'Small coin purse'],
        'Phone' => ['Black smartphone', 'Phone with a cracked screen', 'White phone with a blue case'],
        'ID / Cards' => ['Student ID', 'ATM card', 'Driver license'],
        'Keys' => ['Silver keys', 'Motorcycle key', 'Keys with a red keychain'],
        'Bag' => ['Blue backpack', 'Black tote bag', 'Gray sling bag'],
        'Clothing' => ['Gray jacket', 'PE shirt', 'Black cap'],
        'Electronics' => ['Wireless earphones', 'Power bank', 'Scientific calculator'],
        'Books / Notes' => ['Notebook', 'Engineering textbook', 'Folder of notes'],
        'Other' => ['Folding umbrella', 'Water bottle', 'Eyeglasses'],
    ];

    public function run(): void
    {
        mt_srand(42);

        Report::where('is_sample', true)->delete();
        User::where('email', 'like', '%' . self::EMAIL_DOMAIN)->delete();

        $count = (int) env('SAMPLE_REPORTS', 150);
        $start = now()->subDays(60)->toDateString();
        $end = now()->subDay()->toDateString();

        $rain = app(WeatherService::class)->rainfallRange($start, $end);

        if ($rain === []) {
            $this->command->warn('The weather API could not be reached. Run php artisan weather:fill later.');
        }

        $places = $this->loadPlaces();
        $users = $this->makeUsers(8);

        DB::transaction(function () use ($count, $users, $places, $rain) {
            for ($i = 0; $i < $count; $i++) {
                [$category, $title] = $this->item();

                $this->makeReport(
                    $this->pick($users),
                    mt_rand(1, 100) <= 55 ? 'lost' : 'found',
                    $category,
                    $title,
                    now()->subDays(mt_rand(1, 60)),
                    $this->pick($places),
                    $rain,
                    'open',
                );
            }

            for ($i = 0; $i < 12; $i++) {
                $this->makePair($users, $places, $rain, true);
            }

            for ($i = 0; $i < 6; $i++) {
                $this->makePair($users, $places, $rain, false);
            }
        });

        $total = Report::where('is_sample', true)->count();
        $this->command->info("Created {$total} sample reports and 8 sample students.");
    }

    private function makeUsers(int $count): array
    {
        $users = [];

        for ($i = 1; $i <= $count; $i++) {
            $users[] = User::unguarded(fn () => User::create([
                'name' => "Sample Student {$i}",
                'email' => "sample{$i}" . self::EMAIL_DOMAIN,
                'password' => 'password',
                'email_verified_at' => now(),
            ]));
        }

        return $users;
    }

    private function loadPlaces(): array
    {
        $places = Place::whereNotNull('latitude')->get()
            ->map(fn ($place) => [
                'name' => $place->name,
                'latitude' => $place->latitude,
                'longitude' => $place->longitude,
                'osm_type' => $place->osm_type,
                'osm_id' => $place->osm_id,
            ])
            ->values()
            ->all();

        if ($places !== []) {
            return $places;
        }

        return array_map(
            fn ($name) => ['name' => $name, 'latitude' => null, 'longitude' => null, 'osm_type' => null, 'osm_id' => null],
            ['CCIS Building', 'Learning Commons', 'Administration Building', 'Gymnasium'],
        );
    }

    private function item(): array
    {
        $category = $this->pick(array_keys($this->items));

        return [$category, $this->pick($this->items[$category])];
    }

    private function pick(array $list)
    {
        return $list[mt_rand(0, count($list) - 1)];
    }

    private function makeReport(User $user, string $type, string $category, string $title, Carbon $date, array $place, array $rain, string $status): Report
    {
        $time = $date->copy()->setTime(mt_rand(7, 18), mt_rand(0, 59));

        return Report::unguarded(fn () => Report::create([
            'user_id' => $user->id,
            'type' => $type,
            'title' => $title,
            'description' => "Sample data. {$title} with some marks that help to identify it.",
            'category' => $category,
            'event_date' => $date->toDateString(),
            'place_name' => $place['name'],
            'latitude' => $place['latitude'],
            'longitude' => $place['longitude'],
            'osm_type' => $place['osm_type'],
            'osm_id' => $place['osm_id'],
            'private_detail' => $type === 'found' ? 'Sample secret detail' : null,
            'status' => $status,
            'is_sample' => true,
            'precipitation_mm' => $rain[$date->toDateString()] ?? null,
            'weather_checked_at' => now(),
            'created_at' => $time,
            'updated_at' => $time,
        ]));
    }

    private function makePair(array $users, array $places, array $rain, bool $returned): void
    {
        [$category, $title] = $this->item();

        $owner = $this->pick($users);

        do {
            $finder = $this->pick($users);
        } while ($finder->id === $owner->id);

        $place = $this->pick($places);
        $lostDate = now()->subDays(mt_rand(4, 58));
        $foundDate = $lostDate->copy()->addDays(mt_rand(0, 2));
        $status = $returned ? 'returned' : 'open';

        $lost = $this->makeReport($owner, 'lost', $category, $title, $lostDate, $place, $rain, $status);
        $found = $this->makeReport($finder, 'found', $category, $title, $foundDate, $place, $rain, $status);

        $created = $foundDate->copy()->setTime(mt_rand(8, 17), mt_rand(0, 59));

        ReportMatch::unguarded(fn () => ReportMatch::create([
            'lost_report_id' => $lost->id,
            'found_report_id' => $found->id,
            'score' => mt_rand(70, 98),
            'status' => $returned ? 'confirmed' : 'pending',
            'claim_answer' => $returned ? 'Sample answer from the owner' : null,
            'claimed_at' => $returned ? $created->copy()->addHour() : null,
            'created_at' => $created,
            'updated_at' => $returned ? $created->copy()->addHours(mt_rand(2, 48)) : $created,
        ]));
    }
}