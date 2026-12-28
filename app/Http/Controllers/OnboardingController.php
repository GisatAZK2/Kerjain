<?php

namespace App\Http\Controllers;

use App\Http\Requests\OnboardingRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OnboardingController extends Controller
{
    public function show(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if ($user->isOnboarded()) {
            return redirect()->route('today');
        }

        return Inertia::render('setup', [
            'initialName' => $user->name ?? '',
            'initialTimezone' => $user->timezone ?: 'Asia/Jakarta',
        ]);
    }

    public function store(OnboardingRequest $request): RedirectResponse
    {
        $user = $request->user();

        $user->forceFill([
            'name' => trim($request->string('name')->toString()),
            'timezone' => $request->string('timezone')->toString(),
            'onboarded_at' => $user->onboarded_at ?? now('UTC'),
        ])->save();

        return redirect()->route('today')->with('success', 'Halo, '.$user->name.'! Akunmu siap dipakai.');
    }
}
