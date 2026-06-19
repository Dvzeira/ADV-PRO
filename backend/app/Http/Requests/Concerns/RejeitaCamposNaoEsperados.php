<?php

namespace App\Http\Requests\Concerns;

use Illuminate\Validation\Validator;

/**
 * Por padrão, $request->validate() ignora silenciosamente campos que não estão
 * em rules(). Este projeto exige o oposto: qualquer campo fora do esperado
 * derruba a requisição inteira com 422 — então toda Form Request de
 * criação/edição usa esta trait.
 */
trait RejeitaCamposNaoEsperados
{
    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator) {
            $camposEsperados = array_keys($this->rules());
            $camposRecebidos = array_keys($this->all());

            $camposNaoEsperados = array_diff($camposRecebidos, $camposEsperados);

            foreach ($camposNaoEsperados as $campo) {
                $validator->errors()->add($campo, "O campo '{$campo}' não é permitido.");
            }
        });
    }
}
