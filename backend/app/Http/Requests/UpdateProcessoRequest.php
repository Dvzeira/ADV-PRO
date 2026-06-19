<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProcessoRequest extends FormRequest
{
    use RejeitaCamposNaoEsperados;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'numero' => ['sometimes', 'required', 'string', 'max:255'],
            'data_abertura' => ['sometimes', 'required', 'date'],
            'descricao' => ['sometimes', 'required', 'string'],
            'cliente_id' => ['sometimes', 'required', 'integer', 'exists:clientes,id'],
            'advogado_id' => ['sometimes', 'required', 'integer', 'exists:advogados,id'],
            'uf' => ['sometimes', 'required', 'string', 'size:2'],
        ];
    }
}
