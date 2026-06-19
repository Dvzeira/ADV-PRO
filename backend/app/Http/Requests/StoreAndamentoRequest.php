<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;

class StoreAndamentoRequest extends FormRequest
{
    use RejeitaCamposNaoEsperados;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'processo_id' => ['required', 'integer', 'exists:processos,id'],
            'data' => ['required', 'date'],
            'descricao' => ['required', 'string'],
        ];
    }
}
