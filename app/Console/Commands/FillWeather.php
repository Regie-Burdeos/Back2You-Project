<?php

namespace App\Console\Commands;

use App\Services\WeatherService;
use Illuminate\Console\Command;

class FillWeather extends Command
{
    protected $signature = 'weather:fill';

    protected $description = 'Add weather data to reports that do not have it yet';

    public function handle(WeatherService $weather): int
    {
        $count = $weather->fillMissing();

        $this->info("Added weather to {$count} reports.");

        return self::SUCCESS;
    }
}