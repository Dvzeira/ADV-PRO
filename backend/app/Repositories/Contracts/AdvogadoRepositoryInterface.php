<?php

namespace App\Repositories\Contracts;

use App\Models\Advogado;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface AdvogadoRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator;

    public function buscar(int $id): Advogado;

    public function criar(array $dados): Advogado;

    public function atualizar(int $id, array $dados): Advogado;

    public function remover(int $id): void;
}
