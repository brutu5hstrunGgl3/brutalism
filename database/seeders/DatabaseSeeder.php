<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

      User::factory()->create([
            'name' => 'IT Support Admin',
            'email' => 'admin@tes.com',
            'password' => Hash::make('12345678'), // Di-hash agar dikenali oleh sistem auth Laravel/Fortify
        ]);

        // 2. Opsional: Membuat 10 user acak tambahan di database
        // Berguna jika nanti Anda ingin menguji fitur pencarian, list user, atau data eskalasi
        User::factory(10)->create();
    }
}
