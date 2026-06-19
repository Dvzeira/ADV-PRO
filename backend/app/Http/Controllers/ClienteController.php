<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreClienteRequest;
use App\Http\Requests\UpdateClienteRequest;
use App\Services\ClienteService;

class ClienteController extends Controller
{
    public function __construct(private ClienteService $clienteService)
    {
    }

    public function index()
    {
        return response()->json([
            'msg' => 'Clientes listados com sucesso',
            'data' => $this->clienteService->listar(),
        ]);
    }

    public function store(StoreClienteRequest $request)
    {
        $cliente = $this->clienteService->criar($request->validated());

        return response()->json([
            'msg' => 'Cliente criado com sucesso',
            'data' => $cliente,
        ]);
    }

    public function show(string $id)
    {
        return response()->json([
            'msg' => 'Cliente encontrado com sucesso',
            'data' => $this->clienteService->buscar((int) $id),
        ]);
    }

    public function update(UpdateClienteRequest $request, string $id)
    {
        $cliente = $this->clienteService->atualizar((int) $id, $request->validated());

        return response()->json([
            'msg' => 'Cliente atualizado com sucesso',
            'data' => $cliente,
        ]);
    }

    public function destroy(string $id)
    {
        $this->clienteService->remover((int) $id);

        return response()->json([
            'msg' => 'Cliente deletado com sucesso',
        ]);
    }
}
