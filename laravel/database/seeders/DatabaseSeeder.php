<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. CUPT Super Admin
        User::updateOrCreate(
            ['email' => 'admin@cupt.or.th'],
            [
                'name' => 'CUPT Super Admin',
                'password' => Hash::make('Cupt@2026!'),
                'role' => 'cupt_admin',
                'university_abbr' => 'CUPT',
                'passport_no' => null,
            ]
        );

        // 2. University Admin (CMU)
        User::updateOrCreate(
            ['email' => 'ird@cmu.ac.th'],
            [
                'name' => 'CMU Staff (Uni Admin)',
                'password' => Hash::make('Cmu@2026!'),
                'role' => 'uni_admin',
                'university_abbr' => 'CMU',
                'passport_no' => null,
            ]
        );

        // 3. International Student
        User::updateOrCreate(
            ['email' => 'student@mobility.th'],
            [
                'name' => 'International Student',
                'password' => Hash::make('Student@2026!'),
                'role' => 'student',
                'university_abbr' => 'CMU',
                'passport_no' => 'DE99887766',
            ]
        );
    }
}
