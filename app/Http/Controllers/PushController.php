<?php

namespace App\Http\Controllers;

use App\Notifications\TaskReminder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PushController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'endpoint' => ['required', 'string', 'max:2000'],
            'keys.p256dh' => ['required', 'string', 'max:512'],
            'keys.auth' => ['required', 'string', 'max:512'],
            'contentEncoding' => ['nullable', 'string', 'max:32'],
        ]);

        $request->user()->updatePushSubscription(
            $validated['endpoint'],
            $validated['keys']['p256dh'],
            $validated['keys']['auth'],
            $validated['contentEncoding'] ?? 'aesgcm',
        );

        return response()->json(['status' => 'subscribed']);
    }

    public function destroy(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'endpoint' => ['required', 'string', 'max:2000'],
        ]);

        $request->user()->deletePushSubscription($validated['endpoint']);

        return response()->json(['status' => 'unsubscribed']);
    }

    public function test(Request $request): JsonResponse
    {
        $user = $request->user();

        $user->notifyNow(new TaskReminder(
            title: 'Tes Notifikasi Kerjain',
            body: 'Mantap! Pengingat tugas akan muncul seperti ini.',
            url: '/today',
        ));

        return response()->json([
            'status' => 'sent',
            'subscriptions' => $user->pushSubscriptions()->count(),
        ]);
    }
}
