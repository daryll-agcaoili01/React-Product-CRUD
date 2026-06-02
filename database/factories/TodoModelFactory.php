<?php

namespace Database\Factories;

use App\Models\TodoModel;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TodoModel>
 */
class TodoModelFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            //
            // 'text'=>fake()->sentence()
        ];
    }
}
