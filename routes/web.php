<?php

use App\Http\Controllers\OnboardingController;
use App\Http\Controllers\PushController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    if (auth()->check()) {
        return auth()->user()->isOnboarded()
            ? redirect()->route('today')
            : redirect()->route('setup.show');
    }

    return Inertia::render('welcome');
})->name('home');

Route::get('/offline', fn () => response()->file(public_path('offline.html')))->name('offline');

Route::middleware('auth')->group(function (): void {
    // Setup Awal (onboarding)
    Route::get('/setup', [OnboardingController::class, 'show'])->name('setup.show');
    Route::post('/setup', [OnboardingController::class, 'store'])->name('setup.store');

    // Area aplikasi utama (wajib sudah setup awal)
    Route::middleware('onboarded')->group(function (): void {
        Route::get('/today', [TaskController::class, 'today'])->name('today');
        Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
        Route::post('/tasks', [TaskController::class, 'store'])->name('tasks.store');
        Route::patch('/tasks/{task}', [TaskController::class, 'update'])->name('tasks.update');
        Route::patch('/tasks/{task}/toggle', [TaskController::class, 'toggle'])->name('tasks.toggle');
        Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])->name('tasks.destroy');
        Route::post('/tasks/{id}/restore', [TaskController::class, 'restore'])->name('tasks.restore');
    });

    // Pengaturan
    Route::prefix('settings')->name('settings.')->group(function (): void {
        Route::get('/', fn () => redirect()->route('settings.profile'));
        Route::get('/profile', [SettingsController::class, 'profile'])->name('profile');
        Route::patch('/profile', [SettingsController::class, 'updateProfile'])->name('profile.update');
        Route::delete('/profile', [SettingsController::class, 'destroyAccount'])->name('profile.destroy');

        Route::get('/appearance', [SettingsController::class, 'appearance'])->name('appearance');
        Route::patch('/appearance', [SettingsController::class, 'updateAppearance'])->name('appearance.update');

        Route::get('/notifications', [SettingsController::class, 'notifications'])->name('notifications');
        Route::post('/notifications/{id}/read', [SettingsController::class, 'markNotificationRead'])->name('notifications.read');
        Route::post('/notifications/read-all', [SettingsController::class, 'markAllNotificationsRead'])->name('notifications.read-all');
    });

    // Langganan Web Push (rate-limited)
    Route::middleware('throttle:30,1')->prefix('push')->name('push.')->group(function (): void {
        Route::post('/subscriptions', [PushController::class, 'store'])->name('subscribe');
        Route::delete('/subscriptions', [PushController::class, 'destroy'])->name('unsubscribe');
        Route::post('/test', [PushController::class, 'test'])->name('test');
    });
});
