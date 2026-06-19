<?php

namespace App\Services;

use App\Models\Andamento;
use App\Repositories\Contracts\AndamentoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AndamentoService
{
    public function __construct(
        private AndamentoRepositoryInterface $andamentoRepository,
    ) {
    }

    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return $this->andamentoRepository->listar($porPagina);
    }

    public function buscar(int $id): Andamento
    {
        return $this->andamentoRepository->buscar($id);
    }

    public function criar(array $dados): Andamento
    {
        return $this->andamentoRepository->criar($dados);
    }

    public function atualizar(int $id, array $dados): Andamento
    {
        return $this->andamentoRepository->atualizar($id, $dados);
    }

    public function remover(int $id): void
    {
        $this->andamentoRepository->remover($id);
    }
}
