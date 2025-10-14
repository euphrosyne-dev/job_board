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
        $ads = Advertisement::with('company.members')->get();
        $people = People::with('companies')->get();
        if ($ads->isEmpty() || $people->isEmpty()) {
            return;
        }

        foreach (range(1, 100) as $i) {
            $ad = $ads->random();

            // pick a person who is not a member of the ad's company when possible
            $eligible = $people->filter(function ($p) use ($ad) {
                return !$p->companies->pluck('id')->contains($ad->company_id);
            });
            $applicant = $eligible->isNotEmpty() ? $eligible->random() : $people->random();

            Application::firstOrCreate([
                'advertisement_id' => $ad->id,
                'people_id' => $applicant->id,
            ]);
        }
    }
}
