<?php

use App\Models\Andamento;
use App\Models\Processo;

test('lista andamentos de forma paginada', function () {
    Andamento::factory()->count(3)->create();

    $response = $this->getJson('/api/andamentos');

    $response->assertOk()
        ->assertJsonStructure([
            'msg',
            'data' => ['data', 'current_page', 'per_page', 'total'],
        ]);
});

test('cria andamento vinculado a um processo', function () {
    $processo = Processo::factory()->create();

    $dados = [
        'processo_id' => $processo->id,
        'data' => '2026-01-10',
        'descricao' => 'Audiência marcada',
    ];

    $response = $this->postJson('/api/andamentos', $dados);

    $response->assertOk()->assertJson(['msg' => 'Andamento criado com sucesso']);

    $this->assertDatabaseHas('andamentos', ['processo_id' => $processo->id, 'descricao' => 'Audiência marcada']);
});

test('rejeita criação de andamento sem processo vinculado', function () {
    $response = $this->postJson('/api/andamentos', [
        'data' => '2026-01-10',
        'descricao' => 'Sem processo',
    ]);

    $response->assertStatus(422)->assertJsonValidationErrors('processo_id');
});

test('rejeita criação de andamento com campo não esperado', function () {
    $processo = Processo::factory()->create();

    $response = $this->postJson('/api/andamentos', [
        'processo_id' => $processo->id,
        'data' => '2026-01-10',
        'descricao' => 'Audiência marcada',
        'observacao' => 'campo extra',
    ]);

    $response->assertStatus(422)->assertJsonValidationErrors('observacao');
});

test('soft delete de andamento mantém o registro no banco', function () {
    $andamento = Andamento::factory()->create();

    $response = $this->deleteJson("/api/andamentos/{$andamento->id}");

    $response->assertOk()->assertJson(['msg' => 'Andamento deletado com sucesso']);

    $this->assertSoftDeleted($andamento);
    $this->assertDatabaseHas('andamentos', ['id' => $andamento->id]);
});
