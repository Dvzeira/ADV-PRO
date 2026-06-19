<?php

namespace Database\Factories;

use App\Models\Advogado;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Advogado>
 */
class AdvogadoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nome' => $this->faker->name(),
            'oab' => $this->faker->unique()->numerify('OAB/MG #####'),
            'email' => $this->faker->safeEmail(),
            'telefone' => $this->faker->numerify('(##) #####-####'),
        ];
    }
}
