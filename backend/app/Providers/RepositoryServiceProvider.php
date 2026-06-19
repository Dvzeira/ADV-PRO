<?php

namespace App\Providers;

use App\Repositories\Contracts\AdvogadoRepositoryInterface;
use App\Repositories\Contracts\AndamentoRepositoryInterface;
use App\Repositories\Contracts\ClienteRepositoryInterface;
use App\Repositories\Contracts\ProcessoRepositoryInterface;
use App\Repositories\Eloquent\EloquentAdvogadoRepository;
use App\Repositories\Eloquent\EloquentAndamentoRepository;
use App\Repositories\Eloquent\EloquentClienteRepository;
use App\Repositories\Eloquent\EloquentProcessoRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    /**
     * Mapa interface => implementação. Cada novo módulo (Cliente, Advogado, ...)
     * soma uma linha aqui — é o único lugar do projeto que conhece a implementação concreta.
     */
    protected array $repositorios = [
        ProcessoRepositoryInterface::class => EloquentProcessoRepository::class,
        AndamentoRepositoryInterface::class => EloquentAndamentoRepository::class,
        ClienteRepositoryInterface::class => EloquentClienteRepository::class,
        AdvogadoRepositoryInterface::class => EloquentAdvogadoRepository::class,
    ];

    public function register(): void
    {
        foreach ($this->repositorios as $interface => $implementacao) {
            $this->app->bind($interface, $implementacao);
        }
    }

    public function boot(): void
    {
        //
    }
}
