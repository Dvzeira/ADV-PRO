<?php

namespace App\Repositories\Eloquent;

use App\Models\Advogado;
use App\Repositories\Contracts\AdvogadoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentAdvogadoRepository implements AdvogadoRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return Advogado::paginate($porPagina);
    }

    public function buscar(int $id): Advogado
    {
        return Advogado::findOrFail($id);
    }

    public function criar(array $dados): Advogado
    {
        return Advogado::create($dados);
    }

    public function atualizar(int $id, array $dados): Advogado
    {
        $advogado = Advogado::findOrFail($id);
        $advogado->update($dados);

        return $advogado;
    }

    public function remover(int $id): void
    {
        $advogado = Advogado::findOrFail($id);
        $advogado->delete();
    }
}
