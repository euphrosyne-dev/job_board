<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;
use Illuminate\Support\Facades\Hash;
use Faker\Factory as Faker;

class CompanySeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();

        foreach (range(1, 10) as $i) {
            Company::create([
                'name'             => $faker->company(),
                'email'            => $faker->unique()->companyEmail(),
                'password'         => Hash::make('password'),
                'activities'       => json_encode($faker->randomElements([
                    'Tech', 'Finance', 'Marketing', 'Design', 'Education', 'Construction', 'Health'
                ], rand(1, 3))),
                'description'      => $faker->optional()->paragraph(),
                'location'         => $faker->address(),
                'employees_number' => $faker->optional()->numberBetween(10, 1000),
                'rating'           => $faker->optional()->randomFloat(1, 1, 5),
                'website_url'      => $faker->optional()->url(),
            ]);
        }
    }
}
