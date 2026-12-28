<?php

use App\Models\Task;
use App\Models\User;
use App\Notifications\TaskReminder;
use Illuminate\Support\Facades\Notification;

it('saves theme preference and profile changes', function () {
    $user = User::factory()->create(['theme' => 'system']);

    $this->actingAs($user)
        ->patch('/settings/appearance', ['theme' => 'dark'])
        ->assertRedirect();

    expect($user->fresh()->theme)->toBe('dark');

    $this->actingAs($user)
        ->patch('/settings/profile', [
            'name' => 'Sinta',
            'timezone' => 'Asia/Jayapura',
        ])
        ->assertRedirect();

    expect($user->fresh()->name)->toBe('Sinta')
        ->and($user->fresh()->timezone)->toBe('Asia/Jayapura');
});

it('stores and removes push subscriptions', function () {
    $user = User::factory()->create();
    $endpoint = 'https://fcm.googleapis.com/fcm/send/dummy-endpoint-123';

    $this->actingAs($user)
        ->postJson('/push/subscriptions', [
            'endpoint' => $endpoint,
            'keys' => [
                'p256dh' => 'dummy-p256dh-key',
                'auth' => 'dummy-auth-key',
            ],
            'contentEncoding' => 'aesgcm',
        ])
        ->assertOk()
        ->assertJson(['status' => 'subscribed']);

    expect($user->pushSubscriptions()->count())->toBe(1);

    $this->actingAs($user)
        ->deleteJson('/push/subscriptions', ['endpoint' => $endpoint])
        ->assertOk()
        ->assertJson(['status' => 'unsubscribed']);

    expect($user->pushSubscriptions()->count())->toBe(0);
});

it('sends a test notification when requested', function () {
    Notification::fake();

    $user = User::factory()->create();

    $this->actingAs($user)
        ->postJson('/push/test')
        ->assertOk()
        ->assertJson(['status' => 'sent']);

    Notification::assertSentTo($user, TaskReminder::class);
});

it('deletes user account and all related data after password check', function () {
    $user = User::factory()->create(['password' => 'my-password-123']);
    Task::factory()->for($user)->count(2)->create();

    // Kata sandi salah ditolak
    $this->actingAs($user)
        ->delete('/settings/profile', ['password' => 'wrong-password'])
        ->assertSessionHasErrors('password');

    expect(User::find($user->id))->not->toBeNull();

    // Kata sandi benar menghapus akun dan tugas
    $this->actingAs($user)
        ->delete('/settings/profile', ['password' => 'my-password-123'])
        ->assertRedirect('/');

    expect(User::find($user->id))->toBeNull()
        ->and(Task::withTrashed()->where('user_id', $user->id)->count())->toBe(0);
});
