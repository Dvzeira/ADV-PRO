<?php

namespace App\Services;

use App\Models\Processo;
use App\Repositories\Contracts\AndamentoRepositoryInterface;
use App\Repositories\Contracts\ProcessoRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class ProcessoService
{
    public function __construct(
        private ProcessoRepositoryInterface $processoRepository,
        private AndamentoRepositoryInterface $andamentoRepository,
    ) {
    }

    public function listar(int $porPagina = 15): LengthAwarePaginator
    {
        return $this->processoRepository->listar($porPagina);
    }

    public function buscar(int $id): Processo
    {
        return $this->processoRepository->buscar($id);
    }

    /**
     * Cria o processo e decide a mensagem de retorno a partir da UF —
     * é regra de negócio, por isso vive aqui e não no controller.
     *
     * @return array{mensagem: string, processo: Processo}
     */
    public function criar(array $dados): array
    {
        $processo = $this->processoRepository->criar($dados);

        $mensagem = $processo->uf === 'MG'
            ? 'Processo de MG criado com sucesso'
            : 'Processo fora de MG criado com sucesso';

        return [
            'mensagem' => $mensagem,
            'processo' => $processo,
        ];
    }

    public function atualizar(int $id, array $dados): Processo
    {
        return $this->processoRepository->atualizar($id, $dados);
    }

    /**
     * Remove o processo e seus andamentos juntos (soft delete em cascata).
     *
     * O FK `onDelete('cascade')` de andamentos.processo_id só dispara em exclusão
     * física — soft delete é um UPDATE, então a cascata precisa ser feita aqui,
     * dentro de uma transação, para garantir que processo e andamentos saem juntos
     * (ou nenhum dos dois sai, se algo falhar no meio do caminho).
     */
    public function remover(int $id): void
    {
        DB::transaction(function () use ($id) {
            $this->andamentoRepository->removerPorProcesso($id);
            $this->processoRepository->remover($id);
        });
    }
}
