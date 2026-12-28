<?php

use App\Models\Reminder;
use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;
use Inertia\Testing\AssertableInertia as Assert;

it('creates, updates, deletes, and restores a task', function () {
    $user = User::factory()->create(['timezone' => 'Asia/Jakarta']);

    $this->actingAs($user)
        ->post('/tasks', [
            'title' => 'Buat ringkasan AI',
            'notes' => 'Minimal 2 halaman',
            'priority' => 'high',
            'due_date' => now('Asia/Jakarta')->addDay()->format('Y-m-d'),
            'due_time' => '15:30',
            'label' => 'Kuliah',
            'reminder_offsets' => [60],
        ])
        ->assertRedirect();

    $task = Task::where('user_id', $user->id)->firstOrFail();
    expect($task->title)->toBe('Buat ringkasan AI')
        ->and($task->priority)->toBe('high')
        ->and($task->due_has_time)->toBeTrue()
        ->and($task->reminders()->count())->toBe(1);

    // Update judul & tenggat
    $this->actingAs($user)
        ->patch("/tasks/{$task->id}", [
            'title' => 'Buat ringkasan AI (revisi)',
            'priority' => 'medium',
        ])
        ->assertRedirect();

    expect($task->fresh()->title)->toBe('Buat ringkasan AI (revisi)')
        ->and($task->fresh()->priority)->toBe('medium');

    // Soft delete & restore
    $this->actingAs($user)->delete("/tasks/{$task->id}")->assertRedirect();
    expect(Task::find($task->id))->toBeNull();
    expect(Task::onlyTrashed()->find($task->id))->not->toBeNull();

    $this->actingAs($user)->post("/tasks/{$task->id}/restore")->assertRedirect();
    expect(Task::find($task->id))->not->toBeNull();
});

it('rejects empty task title', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/tasks', [
            'title' => '',
            'priority' => 'low',
        ])
        ->assertSessionHasErrors('title');
});

it('isolates tasks between users using TaskPolicy', function () {
    $userA = User::factory()->create();
    $userB = User::factory()->create();
    $taskA = Task::factory()->for($userA)->create(['title' => 'Rahasia User A']);

    // User B tidak melihat tugas User A di daftar
    $this->actingAs($userB)
        ->get('/tasks')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('tasks/index')
            ->has('activeTasks', 0)
        );

    // User B dilarang mengubah, toggle, atau menghapus tugas User A
    $this->actingAs($userB)->patch("/tasks/{$taskA->id}", ['title' => 'Hack'])->assertForbidden();
    $this->actingAs($userB)->patch("/tasks/{$taskA->id}/toggle")->assertForbidden();
    $this->actingAs($userB)->delete("/tasks/{$taskA->id}")->assertForbidden();
});

it('deactivates pending reminders when task is marked done', function () {
    $user = User::factory()->create();
    $task = Task::factory()->for($user)->create();
    Reminder::factory()->for($task)->for($user)->create([
        'remind_at' => now('UTC')->addHour(),
        'sent_at' => null,
    ]);

    $this->actingAs($user)->patch("/tasks/{$task->id}/toggle")->assertRedirect();

    $task->refresh();
    expect($task->status)->toBe('done')
        ->and($task->completed_at)->not->toBeNull()
        ->and($task->reminders()->whereNull('sent_at')->count())->toBe(0);

    // Toggle lagi untuk membatalkan selesai
    $this->actingAs($user)->patch("/tasks/{$task->id}/toggle")->assertRedirect();
    expect($task->fresh()->status)->toBe('todo')
        ->and($task->fresh()->completed_at)->toBeNull();
});

it('computes today filter using user timezone instead of UTC server time', function () {
    // Set waktu server ke 2026-12-28 18:00 UTC
    // Di Asia/Jakarta (UTC+7) saat itu adalah 2026-12-29 01:00 WIB!
    $this->travelTo(CarbonImmutable::parse('2026-12-28 18:00:00', 'UTC'));

    $user = User::factory()->create(['timezone' => 'Asia/Jakarta']);

    // Tugas A: 2026-12-29 02:30 WIB (= 2026-12-28 19:30 UTC) -> HARI INI & belum lewat di WIB (masih 28 Des di UTC!)
    $taskEarlyWib = Task::factory()->for($user)->create([
        'title' => 'Dini hari WIB',
        'due_at' => CarbonImmutable::parse('2026-12-29 02:30:00', 'Asia/Jakarta')->utc(),
        'due_has_time' => true,
    ]);

    // Tugas B: 2026-12-28 23:30 WIB (= 2026-12-28 16:30 UTC) -> KEMARIN/TERLAMBAT di WIB, tapi masih hari sama di UTC!
    $taskLateYesterdayWib = Task::factory()->for($user)->create([
        'title' => 'Larut kemarin WIB',
        'due_at' => CarbonImmutable::parse('2026-12-28 23:30:00', 'Asia/Jakarta')->utc(),
        'due_has_time' => true,
    ]);

    $this->actingAs($user)
        ->get('/tasks?range=today')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('tasks/index')
            ->has('activeTasks', 1)
            ->where('activeTasks.0.id', $taskEarlyWib->id)
        );

    $this->actingAs($user)
        ->get('/tasks?range=overdue')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('tasks/index')
            ->has('activeTasks', 1)
            ->where('activeTasks.0.id', $taskLateYesterdayWib->id)
        );
});
