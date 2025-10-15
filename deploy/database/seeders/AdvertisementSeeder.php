<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Advertisement;
use App\Models\Company;
use Faker\Factory as Faker;

class AdvertisementSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();
        $companies = Company::with('owner')->get();
        if ($companies->isEmpty()) {
            return;
        }

        foreach (range(1, 50) as $i) {
            $company = $companies->random();
            Advertisement::create([
                'company_id' => $company->id,
                'name'       => $faker->jobTitle(),
                'description'=> $faker->paragraph(4),
                'country'    => $faker->country(),
                'city'       => $faker->city(),
                'region'     => $faker->state(),
                'remote_work'=> $faker->randomElement(['UNKNOWN', 'FULL', 'HYBRID', 'NONE']),
                'job_type'   => $faker->randomElement(['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE']),
                'salary'     => $faker->numberBetween(1500, 10000),
            ]);
        }
    }
}
