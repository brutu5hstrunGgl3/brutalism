<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Membuat 1 user spesifik untuk login testing Anda
        User::factory()->create([
            'name' => 'IT Developer Test',
            'email' => 'admin@example.com',
            'password' => Hash::make('password123'), // Password dienkripsi dengan aman
        ]);

        // Opsional: Membuat 10 user acak tambahan di database jika diperlukan
        User::factory(10)->create();
    }
}