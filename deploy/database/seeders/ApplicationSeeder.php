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

            $eligible = $people->filter(function ($p) use ($ad) {
                return !$p->companies->pluck('id')->contains($ad->company_id);
            });
            $applicant = $eligible->isNotEmpty() ? $eligible->random() : $people->random();

            $defaults = [
                'cv_path' => null,
                'applicant_first_name' => $applicant->first_name,
                'applicant_last_name' => $applicant->last_name,
                'applicant_email' => $applicant->email,
                'applicant_phone' => $applicant->phone,
                'applicant_country' => $applicant->country,
                'applicant_city' => $applicant->city,
                'applicant_region' => $applicant->region,
                'applicant_zip_code' => $applicant->zip_code,
                'applicant_gender' => $applicant->gender,
                'applicant_birthday' => $applicant->birthday,
            ];

            $application = Application::firstOrCreate([
                'advertisement_id' => $ad->id,
                'people_id' => $applicant->id,
            ], $defaults);

            $needsUpdate = false;
            foreach ($defaults as $k => $v) {
                if (is_null($application->{$k}) && !is_null($v)) {
                    $application->{$k} = $v;
                    $needsUpdate = true;
                }
            }
            if ($needsUpdate) {
                $application->save();
            }
        }
    }
}
