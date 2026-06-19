<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAndamentoRequest;
use App\Http\Requests\UpdateAndamentoRequest;
use App\Services\AndamentoService;

class AndamentoController extends Controller
{
    public function __construct(private AndamentoService $andamentoService)
    {
    }

    public function index()
    {
        return response()->json([
            'msg' => 'Andamentos listados com sucesso',
            'data' => $this->andamentoService->listar(),
        ]);
    }

    public function store(StoreAndamentoRequest $request)
    {
        $andamento = $this->andamentoService->criar($request->validated());

        return response()->json([
            'msg' => 'Andamento criado com sucesso',
            'data' => $andamento,
        ]);
    }

    public function show(string $id)
    {
        return response()->json([
            'msg' => 'Andamento encontrado com sucesso',
            'data' => $this->andamentoService->buscar((int) $id),
        ]);
    }

    public function update(UpdateAndamentoRequest $request, string $id)
    {
        $andamento = $this->andamentoService->atualizar((int) $id, $request->validated());

        return response()->json([
            'msg' => 'Andamento atualizado com sucesso',
            'data' => $andamento,
        ]);
    }

    public function destroy(string $id)
    {
        $this->andamentoService->remover((int) $id);

        return response()->json([
            'msg' => 'Andamento deletado com sucesso',
        ]);
    }
}
