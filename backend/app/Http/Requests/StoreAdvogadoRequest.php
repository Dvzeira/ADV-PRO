<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;

class StoreAdvogadoRequest extends FormRequest
{
    use RejeitaCamposNaoEsperados;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nome' => ['required', 'string', 'max:255'],
            'oab' => ['required', 'string', 'max:20', 'unique:advogados,oab'],
            'email' => ['nullable', 'email', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:20'],
        ];
    }
}
