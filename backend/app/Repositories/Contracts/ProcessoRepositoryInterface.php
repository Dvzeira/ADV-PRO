<?php

namespace App\Repositories\Contracts;

use App\Models\Processo;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ProcessoRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator;

    public function buscar(int $id): Processo;

    public function criar(array $dados): Processo;

    public function atualizar(int $id, array $dados): Processo;

    public function remover(int $id): void;
}
