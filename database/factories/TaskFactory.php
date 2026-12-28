<?php

namespace Database\Factories;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'title' => fake()->sentence(3),
            'notes' => fake()->optional(0.4)->sentence(8),
            'status' => 'todo',
            'priority' => fake()->randomElement(Task::PRIORITIES),
            'due_at' => now('UTC')->addDay(),
            'due_has_time' => true,
            'label' => fake()->optional(0.5)->randomElement(['Kuliah', 'Praktikum', 'Pribadi', 'Proyek']),
            'completed_at' => null,
        ];
    }

    public function done(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'done',
            'completed_at' => now('UTC'),
        ]);
    }

    public function withoutDue(): static
    {
        return $this->state(fn (array $attributes) => [
            'due_at' => null,
            'due_has_time' => false,
        ]);
    }
}
