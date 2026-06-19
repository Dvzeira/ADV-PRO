<?php

namespace App\Repositories\Eloquent;

use App\Models\Andamento;
use App\Repositories\Contracts\AndamentoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentAndamentoRepository implements AndamentoRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return Andamento::with(['processo'])->paginate($porPagina);
    }

    public function buscar(int $id): Andamento
    {
        return Andamento::with(['processo'])->findOrFail($id);
    }

    public function criar(array $dados): Andamento
    {
        return Andamento::create($dados);
    }

    public function atualizar(int $id, array $dados): Andamento
    {
        $andamento = Andamento::findOrFail($id);
        $andamento->update($dados);

        return $andamento;
    }

    public function remover(int $id): void
    {
        $andamento = Andamento::findOrFail($id);
        $andamento->delete();
    }

    public function removerPorProcesso(int $processoId): void
    {
        // Builder::delete() em model com SoftDeletes vira UPDATE deleted_at (via SoftDeletingScope::onDelete)
        Andamento::where('processo_id', $processoId)->delete();
    }
}
