<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\People;
use Illuminate\Support\Facades\Hash;
use Faker\Factory as Faker;

class PeopleSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();

        foreach (range(1, 30) as $i) {
            People::create([
                'first_name' => $faker->firstName(),
                'last_name'  => $faker->lastName(),
                'gender'     => $faker->randomElement(['MALE', 'FEMALE', 'UNDEFINED']),
                'birthday'   => $faker->date('Y-m-d', '2000-01-01'),
                'email'      => $faker->unique()->safeEmail(),
                'password'   => Hash::make('password'),
                'phone'      => $faker->optional()->phoneNumber(),
                'country'    => $faker->country(),
                'city'       => $faker->city(),
                'region'     => $faker->optional()->state(),
                'zip_code'   => $faker->optional()->postcode(),
            ]);
        }
    }
}
