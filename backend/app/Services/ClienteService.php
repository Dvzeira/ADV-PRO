<?php

namespace App\Services;

use App\Models\Cliente;
use App\Repositories\Contracts\ClienteRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ClienteService
{
    public function __construct(
        private ClienteRepositoryInterface $clienteRepository,
    ) {
    }

    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return $this->clienteRepository->listar($porPagina);
    }

    public function buscar(int $id): Cliente
    {
        return $this->clienteRepository->buscar($id);
    }

    public function criar(array $dados): Cliente
    {
        return $this->clienteRepository->criar($dados);
    }

    public function atualizar(int $id, array $dados): Cliente
    {
        return $this->clienteRepository->atualizar($id, $dados);
    }

    public function remover(int $id): void
    {
        $this->clienteRepository->remover($id);
    }
}
