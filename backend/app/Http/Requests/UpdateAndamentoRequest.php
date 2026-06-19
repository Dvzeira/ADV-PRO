<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RejeitaCamposNaoEsperados;
use Illuminate\Foundation\Http\FormRequest;

class UpdateAndamentoRequest extends FormRequest
{
    use RejeitaCamposNaoEsperados;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'processo_id' => ['sometimes', 'required', 'integer', 'exists:processos,id'],
            'data' => ['sometimes', 'required', 'date'],
            'descricao' => ['sometimes', 'required', 'string'],
        ];
    }
}
