<?php

namespace App\Repositories\Eloquent;

use App\Models\Processo;
use App\Repositories\Contracts\ProcessoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentProcessoRepository implements ProcessoRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return Processo::with(['andamentos', 'cliente', 'advogado'])->paginate($porPagina);
    }

    public function buscar(int $id): Processo
    {
        return Processo::with(['andamentos', 'cliente', 'advogado'])->findOrFail($id);
    }

    public function criar(array $dados): Processo
    {
        return Processo::create($dados);
    }

    public function atualizar(int $id, array $dados): Processo
    {
        $processo = Processo::findOrFail($id);
        $processo->update($dados);

        return $processo;
    }

    public function remover(int $id): void
    {
        $processo = Processo::findOrFail($id);
        $processo->delete();
    }
}
