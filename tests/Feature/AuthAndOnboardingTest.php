<?php

use App\Models\User;

it('redirects unauthenticated users from protected pages to login', function () {
    $this->get('/today')->assertRedirect('/login');
    $this->get('/tasks')->assertRedirect('/login');
    $this->get('/setup')->assertRedirect('/login');
    $this->get('/settings/profile')->assertRedirect('/login');
});

it('renders the guest hero welcome page', function () {
    $this->get('/')->assertOk();
});

it('registers a user with hashed password and redirects to setup', function () {
    $response = $this->post('/register', [
        'email' => 'baru@example.test',
        'password' => 'PasswordKuat123!',
        'password_confirmation' => 'PasswordKuat123!',
    ]);

    $response->assertRedirect('/today');
    $this->assertAuthenticated();

    $user = User::where('email', 'baru@example.test')->firstOrFail();
    expect($user->onboarded_at)->toBeNull();
    expect($user->password)->not->toBe('PasswordKuat123!');

    // Belum onboarded tidak bisa membuka dashboard /today
    $this->get('/today')->assertRedirect('/setup');
});

it('rejects duplicate email registration', function () {
    User::factory()->create(['email' => 'ada@example.test']);

    $this->post('/register', [
        'email' => 'ada@example.test',
        'password' => 'PasswordKuat123!',
        'password_confirmation' => 'PasswordKuat123!',
    ])->assertSessionHasErrors('email');
});

it('completes onboarding and unlocks dashboard', function () {
    $user = User::factory()->notOnboarded()->create();

    $this->actingAs($user)
        ->get('/today')
        ->assertRedirect('/setup');

    $this->actingAs($user)
        ->post('/setup', [
            'name' => 'Raka',
            'timezone' => 'Asia/Makassar',
        ])
        ->assertRedirect('/today');

    $user->refresh();
    expect($user->name)->toBe('Raka')
        ->and($user->timezone)->toBe('Asia/Makassar')
        ->and($user->onboarded_at)->not->toBeNull();

    // Setelah setup, tidak boleh diarahkan ulang ke /setup
    $this->actingAs($user)->get('/today')->assertOk();
    $this->actingAs($user)->get('/setup')->assertRedirect('/today');
});

it('logs in an existing user with remember option', function () {
    $user = User::factory()->create([
        'email' => 'dina@example.test',
        'password' => 'secret123',
    ]);

    $this->post('/login', [
        'email' => 'dina@example.test',
        'password' => 'secret123',
        'remember' => true,
    ])->assertRedirect('/today');

    $this->assertAuthenticatedAs($user);
});
