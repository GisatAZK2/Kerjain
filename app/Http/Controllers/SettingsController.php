<?php

namespace App\Http\Controllers;

use DateTimeZone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function profile(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('settings/profile', [
            'profile' => [
                'name' => $user->name ?? '',
                'email' => $user->email,
                'timezone' => $user->timezone ?: 'Asia/Jakarta',
            ],
        ]);
    }

    public function updateProfile(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:40'],
            'timezone' => ['required', 'string', Rule::in(DateTimeZone::listIdentifiers())],
        ], [
            'name.required' => 'Nama panggilan wajib diisi.',
            'name.min' => 'Nama panggilan minimal 2 karakter.',
            'name.max' => 'Nama panggilan maksimal 40 karakter.',
            'timezone.in' => 'Zona waktu tidak dikenali.',
        ]);

        $request->user()->forceFill([
            'name' => trim($validated['name']),
            'timezone' => $validated['timezone'],
            'onboarded_at' => $request->user()->onboarded_at ?? now('UTC'),
        ])->save();

        return back()->with('success', 'Profil berhasil disimpan.');
    }

    public function appearance(Request $request): Response
    {
        return Inertia::render('settings/appearance', [
            'theme' => $request->user()->theme ?: 'system',
        ]);
    }

    public function updateAppearance(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'theme' => ['required', Rule::in(['system', 'light', 'dark'])],
        ]);

        $request->user()->forceFill([
            'theme' => $validated['theme'],
        ])->save();

        return back()->with('success', 'Tema tampilan diperbarui.');
    }

    public function notifications(Request $request): Response
    {
        $user = $request->user();

        $notifications = $user->notifications()
            ->latest()
            ->limit(30)
            ->get()
            ->map(fn ($notification) => [
                'id' => $notification->id,
                'title' => $notification->data['title'] ?? 'Pengingat tugas',
                'body' => $notification->data['body'] ?? '',
                'url' => $notification->data['url'] ?? '/tasks',
                'read_at' => $notification->read_at?->toIso8601String(),
                'created_at' => $notification->created_at?->toIso8601String(),
            ]);

        return Inertia::render('settings/notifications', [
            'subscriptionsCount' => $user->pushSubscriptions()->count(),
            'notifications' => $notifications,
            'vapidConfigured' => filled(config('webpush.vapid.public_key')) && filled(config('webpush.vapid.private_key')),
        ]);
    }

    public function markNotificationRead(Request $request, string $id): RedirectResponse
    {
        $notification = $request->user()->notifications()->where('id', $id)->firstOrFail();
        $notification->markAsRead();

        return back();
    }

    public function markAllNotificationsRead(Request $request): RedirectResponse
    {
        $request->user()->unreadNotifications->markAsRead();

        return back()->with('success', 'Semua notifikasi ditandai sudah dibaca.');
    }

    public function destroyAccount(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'string'],
        ], [
            'password.required' => 'Masukkan kata sandi untuk konfirmasi.',
        ]);

        $user = $request->user();

        if (! Hash::check((string) $request->input('password'), $user->password)) {
            throw ValidationException::withMessages([
                'password' => 'Kata sandi tidak cocok.',
            ]);
        }

        // Hapus langganan push dan data terkait sebelum menghapus akun.
        $user->pushSubscriptions()->delete();
        $user->tasks()->withTrashed()->forceDelete();
        $user->notifications()->delete();

        Auth::logout();
        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/')->with('success', 'Akun dan seluruh data berhasil dihapus.');
    }
}
