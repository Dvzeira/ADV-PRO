<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;

class StoreProcessoRequest extends FormRequest
{
    use RejeitaCamposNaoEsperados;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'numero' => ['required', 'string', 'max:255'],
            'data_abertura' => ['required', 'date'],
            'descricao' => ['required', 'string'],
            'cliente_id' => ['required', 'integer', 'exists:clientes,id'],
            'advogado_id' => ['required', 'integer', 'exists:advogados,id'],
            'uf' => ['required', 'string', 'size:2'],
        ];
    }
}
