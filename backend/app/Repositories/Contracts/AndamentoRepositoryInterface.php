<?php

namespace App\Repositories\Contracts;

use App\Models\Andamento;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface AndamentoRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator;

    public function buscar(int $id): Andamento;

    public function criar(array $dados): Andamento;

    public function atualizar(int $id, array $dados): Andamento;

    public function remover(int $id): void;

    public function removerPorProcesso(int $processoId): void;
}
