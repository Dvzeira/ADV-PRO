<?php

namespace App\Repositories\Contracts;

use App\Models\Cliente;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ClienteRepositoryInterface
{
    public function listar(int $porPagina = 15): LengthAwarePaginator;

    public function buscar(int $id): Cliente;

    public function criar(array $dados): Cliente;

    public function atualizar(int $id, array $dados): Cliente;

    public function remover(int $id): void;
}
