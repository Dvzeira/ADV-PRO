<?php

namespace App\Repositories\Eloquent;

use App\Models\Cliente;
use App\Repositories\Contracts\ClienteRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentClienteRepository implements ClienteRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return Cliente::paginate($porPagina);
    }

    public function buscar(int $id): Cliente
    {
        return Cliente::findOrFail($id);
    }

    public function criar(array $dados): Cliente
    {
        return Cliente::create($dados);
    }

    public function atualizar(int $id, array $dados): Cliente
    {
        $cliente = Cliente::findOrFail($id);
        $cliente->update($dados);

        return $cliente;
    }

    public function remover(int $id): void
    {
        $cliente = Cliente::findOrFail($id);
        $cliente->delete();
    }
}
