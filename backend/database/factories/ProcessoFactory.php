<?php

namespace Database\Factories;

use App\Models\Advogado;
use App\Models\Cliente;
use App\Models\Processo;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Processo>
 */
class ProcessoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'numero' => $this->faker->numerify('#######-##.####.#.##.####'),
            'data_abertura' => $this->faker->date(),
            'descricao' => $this->faker->sentence(),
            'cliente_id' => Cliente::factory(),
            'advogado_id' => Advogado::factory(),
            'uf' => $this->faker->randomElement(['MG', 'SP', 'RJ', 'BA', 'PR']),
        ];
    }

    public function deMG(): static
    {
        return $this->state(fn (array $attributes) => ['uf' => 'MG']);
    }

    public function foraDeMG(): static
    {
        return $this->state(fn (array $attributes) => ['uf' => 'SP']);
    }
}
