<?php

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Actions\Fortify\ResetUserPassword;
use App\Actions\Fortify\UpdateUserPassword;
use App\Actions\Fortify\UpdateUserProfileInformation;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Laravel\Fortify\Fortify;

// Tambahkan atau pastikan dua baris Contracts ini ada di bagian atas file:
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;
use Laravel\Fortify\Contracts\LogoutResponse as LogoutResponseContract;

class FortifyServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Limiter bawaan Anda
        RateLimiter::for('login', function (Request $request) {
            $email = (string) $request->email;
            return Limit::perMinute(5)->by($email . $request->ip());
        });

        // Tampilan login view menggunakan Blade + React
        Fortify::loginView(function () {
            return view('login');
        });

        // 3. Menggunakan interface contract yang benar untuk Login
        $this->app->instance(LoginResponseContract::class, new class implements LoginResponseContract {
            public function toResponse($request) {
                return $request->wantsJson()
                    ? response()->json(['status' => 'success', 'message' => 'Login berhasil'], 200)
                    : redirect()->intended(config('fortify.home'));
            }
        });

        // 4. Menggunakan interface contract yang benar untuk Logout
        $this->app->instance(LogoutResponseContract::class, new class implements LogoutResponseContract {
            public function toResponse($request) {
                return $request->wantsJson()
                    ? response()->json(['status' => 'success', 'message' => 'Logout berhasil'], 200)
                    : redirect('/login');
            }
        });
    }
}