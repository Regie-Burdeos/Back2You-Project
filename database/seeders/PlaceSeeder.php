<?php

namespace Database\Seeders;

use App\Models\Place;
use Illuminate\Database\Seeder;

class PlaceSeeder extends Seeder
{
    public function run(): void
    {
        $names = [
            'CCIS Building',
            'CSU Administration Building',
            'President Building',
            'Batok Hall',
            'Hon. Elisa R. Ochoa Learning Commons',
            'Guest House 2',
        ];

        foreach ($names as $name) {
            Place::updateOrCreate(
                ['name' => $name, 'source' => 'seed'],
                ['category' => 'building'],
            );
        }
    }
}