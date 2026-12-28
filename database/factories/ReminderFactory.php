<?php

namespace Database\Factories;

use App\Models\Reminder;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Reminder>
 */
class ReminderFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'task_id' => Task::factory(),
            'user_id' => User::factory(),
            'remind_at' => now('UTC')->addHour(),
            'offset_minutes' => 60,
            'sent_at' => null,
        ];
    }

    public function due(): static
    {
        return $this->state(fn (array $attributes) => [
            'remind_at' => now('UTC')->subMinutes(2),
            'sent_at' => null,
        ]);
    }
}
