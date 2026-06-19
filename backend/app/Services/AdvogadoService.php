<?php

namespace App\Services;

use App\Models\Advogado;
use App\Repositories\Contracts\AdvogadoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AdvogadoService
{
    public function __construct(
        private AdvogadoRepositoryInterface $advogadoRepository,
    ) {
    }

    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return $this->advogadoRepository->listar($porPagina);
    }

    public function buscar(int $id): Advogado
    {
        return $this->advogadoRepository->buscar($id);
    }

    public function criar(array $dados): Advogado
    {
        return $this->advogadoRepository->criar($dados);
    }

    public function atualizar(int $id, array $dados): Advogado
    {
        return $this->advogadoRepository->atualizar($id, $dados);
    }

    public function remover(int $id): void
    {
        $this->advogadoRepository->remover($id);
    }
}
