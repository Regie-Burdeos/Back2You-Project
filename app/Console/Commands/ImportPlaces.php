<?php

namespace App\Console\Commands;

use App\Services\PlaceService;
use Illuminate\Console\Command;

class ImportPlaces extends Command
{
    protected $signature = 'places:import {--force}';

    protected $description = 'Import CSU campus places from OpenStreetMap';

    public function handle(PlaceService $places): int
    {
        if (! $this->option('force') && $places->isFresh()) {
            $this->info('Places were imported recently. Use --force to import again.');

            return self::SUCCESS;
        }

        $count = $places->import();

        if ($count === null) {
            $this->warn('OpenStreetMap could not be reached. The saved places are still available.');

            return self::FAILURE;
        }

        $this->info("Imported {$count} places.");

        return self::SUCCESS;
    }
}