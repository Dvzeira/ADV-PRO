<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProcessoController;
use App\Http\Controllers\AndamentoController;
use App\Http\Controllers\ClienteController;
use App\Http\Controllers\AdvogadoController;

Route::apiResource('processos', ProcessoController::class);
Route::apiResource('andamentos', AndamentoController::class);
Route::apiResource('clientes', ClienteController::class);
Route::apiResource('advogados', AdvogadoController::class);