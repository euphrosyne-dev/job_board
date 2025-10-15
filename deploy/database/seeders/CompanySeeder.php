<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;
use App\Models\People;
use Illuminate\Support\Facades\Hash;
use Faker\Factory as Faker;
use Illuminate\Support\Str;

class CompanySeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();

        // pool of people not yet assigned to any company (one-to-one membership)
        $peopleIds = People::pluck('id')->shuffle()->values()->toArray();

        foreach (range(1, 10) as $i) {
            if (empty($peopleIds)) {
                break; // plus de personnes disponibles
            }
            // pick and remove one owner from the pool
            $ownerId = array_shift($peopleIds);
            $company = Company::create([
                'name'             => $faker->company(),
                'email'            => null,
                'password'         => null,
                'activities'       => json_encode($faker->randomElements([
                    'Tech', 'Finance', 'Marketing', 'Design', 'Education', 'Construction', 'Health'
                ], rand(1, 3))),
                'description'      => $faker->optional()->paragraph(),
                'location'         => $faker->address(),
                'employees_number' => $faker->optional()->numberBetween(10, 1000),
                'rating'           => $faker->optional()->randomFloat(1, 1, 5),
                'website_url'      => $faker->optional()->url(),
                'owner_people_id'  => $ownerId,
                'invite_code'      => Str::upper(Str::random(8)),
            ]);

            // attach owner
            $company->members()->syncWithoutDetaching([$ownerId]);

            // attach some additional members uniquely from the remaining pool
            $maxAdditional = min(rand(0, 4), count($peopleIds));
            if ($maxAdditional > 0) {
                $additionalMembers = array_splice($peopleIds, 0, $maxAdditional);
                if (!empty($additionalMembers)) {
                    $company->members()->syncWithoutDetaching($additionalMembers);
                }
            }
        }
    }
}
