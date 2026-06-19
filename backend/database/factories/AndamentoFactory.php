<?php

namespace Database\Factories;

use App\Models\Andamento;
use App\Models\Processo;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Andamento>
 */
class AndamentoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'processo_id' => Processo::factory(),
            'data' => $this->faker->date(),
            'descricao' => $this->faker->sentence(),
        ];
    }
}
