<?php

use App\Models\Reminder;
use App\Models\Task;
use App\Models\User;
use App\Notifications\TaskReminder;
use Illuminate\Support\Facades\Notification;

it('dispatches due reminder exactly once and ignores duplicate runs', function () {
    Notification::fake();

    $user = User::factory()->create();
    $task = Task::factory()->for($user)->create(['title' => 'Kumpul tugas']);
    $reminder = Reminder::factory()->for($task)->for($user)->due()->create();

    $this->artisan('reminders:dispatch')->assertSuccessful();
    $this->artisan('reminders:dispatch')->assertSuccessful();

    Notification::assertSentToTimes($user, TaskReminder::class, 1);
    expect($reminder->fresh()->sent_at)->not->toBeNull();
});

it('does not dispatch future reminders', function () {
    Notification::fake();

    $user = User::factory()->create();
    $task = Task::factory()->for($user)->create();
    $reminder = Reminder::factory()->for($task)->for($user)->create([
        'remind_at' => now('UTC')->addHours(2),
        'sent_at' => null,
    ]);

    $this->artisan('reminders:dispatch')->assertSuccessful();

    Notification::assertNothingSent();
    expect($reminder->fresh()->sent_at)->toBeNull();
});

it('does not dispatch reminders for completed or soft-deleted tasks', function () {
    Notification::fake();

    $user = User::factory()->create();
    $doneTask = Task::factory()->for($user)->done()->create();
    $deletedTask = Task::factory()->for($user)->create();
    $deletedTask->delete();

    Reminder::factory()->for($doneTask)->for($user)->due()->create();
    Reminder::factory()->for($deletedTask)->for($user)->due()->create();

    $this->artisan('reminders:dispatch')->assertSuccessful();

    Notification::assertNothingSent();
});
