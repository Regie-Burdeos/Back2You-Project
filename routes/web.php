<?php

use App\Http\Controllers\MatchController;
use App\Http\Controllers\NotificationController;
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

    Route::resource('reports', ReportController::class);

    Route::get('matches', [MatchController::class, 'index'])->name('matches.index');
    Route::post('matches/{match}/claim', [MatchController::class, 'claim'])->name('matches.claim');
    Route::post('matches/{match}/confirm', [MatchController::class, 'confirm'])->name('matches.confirm');
    Route::post('matches/{match}/reject', [MatchController::class, 'reject'])->name('matches.reject');

    Route::get('notifications', [NotificationController::class, 'index'])->name('notifications.index');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';