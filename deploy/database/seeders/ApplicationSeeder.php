<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Application;
use App\Models\Advertisement;
use App\Models\People;
use Faker\Factory as Faker;

class ApplicationSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();
        $peopleIds = People::pluck('id')->toArray();
        $advertisementIds = Advertisement::pluck('id')->toArray();

        foreach (range(1, 100) as $i) {
            $advertisementId = $faker->randomElement($advertisementIds);
            $peopleId = $faker->randomElement($peopleIds);

            Application::firstOrCreate([
                'advertisement_id' => $advertisementId,
                'people_id' => $peopleId,
            ]);
        }
    }
}
