<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'login', 'logout'],

    'allowed_methods' => ['POST', 'GET', 'OPTIONS'],

    // Mengunci origin secara spesifik agar terhindar dari CSRF exploit lintas domain
    'allowed_origins' => [
        'http://localhost:8000',
        'http://127.0.0.1:8000',
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['X-Requested-With', 'Content-Type', 'Accept', 'Authorization', 'X-XSRF-TOKEN'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true, // WAJIB TRUE agar cookie session Fortify diizinkan lewat
];