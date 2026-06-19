<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateClienteRequest extends FormRequest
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
            'cpf_cnpj' => ['sometimes', 'required', 'string', 'max:20', Rule::unique('clientes', 'cpf_cnpj')->ignore($this->route('cliente'))],
            'email' => ['nullable', 'email', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:20'],
        ];
    }
}
