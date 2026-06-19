<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAdvogadoRequest;
use App\Http\Requests\UpdateAdvogadoRequest;
use App\Services\AdvogadoService;

class AdvogadoController extends Controller
{
    public function __construct(private AdvogadoService $advogadoService)
    {
    }

    public function index()
    {
        return response()->json([
            'msg' => 'Advogados listados com sucesso',
            'data' => $this->advogadoService->listar(),
        ]);
    }

    public function store(StoreAdvogadoRequest $request)
    {
        $advogado = $this->advogadoService->criar($request->validated());

        return response()->json([
            'msg' => 'Advogado criado com sucesso',
            'data' => $advogado,
        ]);
    }

    public function show(string $id)
    {
        return response()->json([
            'msg' => 'Advogado encontrado com sucesso',
            'data' => $this->advogadoService->buscar((int) $id),
        ]);
    }

    public function update(UpdateAdvogadoRequest $request, string $id)
    {
        $advogado = $this->advogadoService->atualizar((int) $id, $request->validated());

        return response()->json([
            'msg' => 'Advogado atualizado com sucesso',
            'data' => $advogado,
        ]);
    }

    public function destroy(string $id)
    {
        $this->advogadoService->remover((int) $id);

        return response()->json([
            'msg' => 'Advogado deletado com sucesso',
        ]);
    }
}
