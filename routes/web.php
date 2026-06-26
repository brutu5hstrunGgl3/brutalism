<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
// Jalur Tampilan murni di browser
Route::get('/', function () {
    return view('login'); 
})->name('/')->middleware('guest');

Route::get('/home', function () {
    return view('home'); 
})->name('home')->middleware('auth'); // Mengunci halaman dashboard

