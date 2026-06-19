<?php

use App\Models\Andamento;
use App\Models\Processo;

test('lista processos de forma paginada', function () {
    Processo::factory()->count(3)->create();

    $response = $this->getJson('/api/processos');

    $response->assertOk()
        ->assertJsonStructure([
            'msg',
            'data' => ['data', 'current_page', 'per_page', 'total'],
        ]);
});

test('cria processo de MG e retorna a mensagem correta', function () {
    $dados = Processo::factory()->deMG()->make()->only([
        'numero', 'data_abertura', 'descricao', 'cliente_id', 'advogado_id', 'uf',
    ]);

    $response = $this->postJson('/api/processos', $dados);

    $response->assertOk()
        ->assertJson(['msg' => 'Processo de MG criado com sucesso']);

    $this->assertDatabaseHas('processos', ['numero' => $dados['numero'], 'uf' => 'MG']);
});

test('cria processo fora de MG e retorna a mensagem correta', function () {
    $dados = Processo::factory()->foraDeMG()->make()->only([
        'numero', 'data_abertura', 'descricao', 'cliente_id', 'advogado_id', 'uf',
    ]);

    $response = $this->postJson('/api/processos', $dados);

    $response->assertOk()
        ->assertJson(['msg' => 'Processo fora de MG criado com sucesso']);
});

test('rejeita criação de processo com campo não esperado', function () {
    $dados = Processo::factory()->make()->only([
        'numero', 'data_abertura', 'descricao', 'cliente_id', 'advogado_id', 'uf',
    ]);
    $dados['observacao'] = 'campo que não deveria existir';

    $response = $this->postJson('/api/processos', $dados);

    $response->assertStatus(422)
        ->assertJsonValidationErrors('observacao');

    $this->assertDatabaseMissing('processos', ['numero' => $dados['numero']]);
});

test('rejeita criação de processo sem campos obrigatórios', function () {
    $response = $this->postJson('/api/processos', []);

    $response->assertStatus(422)
        ->assertJsonValidationErrors(['numero', 'data_abertura', 'descricao', 'cliente_id', 'advogado_id', 'uf']);
});

test('remove processo e seus andamentos juntos via soft delete', function () {
    $processo = Processo::factory()->create();
    $andamentos = Andamento::factory()->count(2)->for($processo)->create();

    $response = $this->deleteJson("/api/processos/{$processo->id}");

    $response->assertOk()->assertJson(['msg' => 'Processo deletado com sucesso']);

    // Somem das listagens normais (soft delete)...
    $this->assertSoftDeleted($processo);
    foreach ($andamentos as $andamento) {
        $this->assertSoftDeleted($andamento);
    }

    // ...mas o registro continua no banco, não foi excluído fisicamente
    $this->assertDatabaseHas('processos', ['id' => $processo->id]);
    foreach ($andamentos as $andamento) {
        $this->assertDatabaseHas('andamentos', ['id' => $andamento->id]);
    }
});
