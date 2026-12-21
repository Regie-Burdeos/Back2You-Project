    <?php

    use App\Http\Controllers\MapController;
    use App\Http\Controllers\DashboardController;
    use App\Http\Controllers\MatchController;
    use App\Http\Controllers\NotificationController;
    use App\Http\Controllers\PlaceController;
    use App\Http\Controllers\ReportController;
    use App\Http\Controllers\StoryController;
    use Illuminate\Support\Facades\Route;
    use Inertia\Inertia;

    Route::get('/', function () {
        return Inertia::render('welcome');
    })->name('home');

    Route::get('story', function () {
        return Inertia::render('story');
    })->name('story');

    Route::get('story/data', [StoryController::class, 'data'])
        ->middleware('throttle:60,1')
        ->name('story.data');

    Route::middleware(['auth'])->group(function () {
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::get('map', [MapController::class, 'index'])->name('map');
        Route::resource('reports', ReportController::class);

        Route::get('matches', [MatchController::class, 'index'])->name('matches.index');
        Route::post('matches/{match}/claim', [MatchController::class, 'claim'])->name('matches.claim');
        Route::post('matches/{match}/confirm', [MatchController::class, 'confirm'])->name('matches.confirm');
        Route::post('matches/{match}/reject', [MatchController::class, 'reject'])->name('matches.reject');
        Route::post('matches/{match}/returned', [MatchController::class, 'returned'])->name('matches.returned');
        Route::post('reports/{report}/claim', [MatchController::class, 'claimReport'])->name('reports.claim');

        Route::get('notifications', [NotificationController::class, 'index'])->name('notifications.index');

        Route::get('places', [PlaceController::class, 'index'])->name('places.index');
        Route::get('places/search', [PlaceController::class, 'search'])
            ->middleware('throttle:30,1')
            ->name('places.search');
    });

    require __DIR__.'/settings.php';
    require __DIR__.'/auth.php';