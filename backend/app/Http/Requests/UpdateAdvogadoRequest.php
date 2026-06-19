<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAdvogadoRequest extends FormRequest
{
    use RejeitaCamposNaoEsperados;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nome' => ['sometimes', 'required', 'string', 'max:255'],
            'oab' => ['sometimes', 'required', 'string', 'max:20', Rule::unique('advogados', 'oab')->ignore($this->route('advogado'))],
            'email' => ['nullable', 'email', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:20'],
        ];
    }
}
