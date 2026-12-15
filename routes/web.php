<?php

use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // All 7 report routes, for logged-in students only
    Route::resource('reports', ReportController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';