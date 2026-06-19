<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProcessoRequest;
use App\Http\Requests\UpdateProcessoRequest;
use App\Services\ProcessoService;

class ProcessoController extends Controller
{
    public function __construct(private ProcessoService $processoService)
    {
    }

    public function index()
    {
        return response()->json([
            'msg' => 'Processos listados com sucesso',
            'data' => $this->processoService->listar(),
        ]);
    }

    public function store(StoreProcessoRequest $request)
    {
        $resultado = $this->processoService->criar($request->validated());

        return response()->json([
            'msg' => $resultado['mensagem'],
            'data' => $resultado['processo'],
        ]);
    }

    public function show(string $id)
    {
        return response()->json([
            'msg' => 'Processo encontrado com sucesso',
            'data' => $this->processoService->buscar((int) $id),
        ]);
    }

    public function update(UpdateProcessoRequest $request, string $id)
    {
        $processo = $this->processoService->atualizar((int) $id, $request->validated());

        return response()->json([
            'msg' => 'Processo atualizado com sucesso',
            'data' => $processo,
        ]);
    }

    public function destroy(string $id)
    {
        $this->processoService->remover((int) $id);

        return response()->json([
            'msg' => 'Processo deletado com sucesso',
        ]);
    }
}
