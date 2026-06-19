<?php

use App\Models\Advogado;

test('lista advogados de forma paginada', function () {
    Advogado::factory()->count(3)->create();

    $response = $this->getJson('/api/advogados');

    $response->assertOk()
        ->assertJsonStructure([
            'msg',
            'data' => ['data', 'current_page', 'per_page', 'total'],
        ]);
});

test('cria advogado com sucesso', function () {
    $dados = Advogado::factory()->make()->only(['nome', 'oab', 'email', 'telefone']);

    $response = $this->postJson('/api/advogados', $dados);

    $response->assertOk()
        ->assertJson(['msg' => 'Advogado criado com sucesso']);

    $this->assertDatabaseHas('advogados', ['oab' => $dados['oab']]);
});

test('rejeita criação de advogado com campo não esperado', function () {
    $dados = Advogado::factory()->make()->only(['nome', 'oab', 'email', 'telefone']);
    $dados['observacao'] = 'campo que não deveria existir';

    $response = $this->postJson('/api/advogados', $dados);

    $response->assertStatus(422)
        ->assertJsonValidationErrors('observacao');

    $this->assertDatabaseMissing('advogados', ['oab' => $dados['oab']]);
});

test('rejeita criação de advogado sem campos obrigatórios', function () {
    $response = $this->postJson('/api/advogados', []);

    $response->assertStatus(422)
        ->assertJsonValidationErrors(['nome', 'oab']);
});

test('rejeita criação de advogado com oab duplicada', function () {
    $existente = Advogado::factory()->create();

    $dados = Advogado::factory()->make(['oab' => $existente->oab])
        ->only(['nome', 'oab', 'email', 'telefone']);

    $response = $this->postJson('/api/advogados', $dados);

    $response->assertStatus(422)
        ->assertJsonValidationErrors('oab');
});

test('atualiza advogado existente', function () {
    $advogado = Advogado::factory()->create();

    $response = $this->putJson("/api/advogados/{$advogado->id}", ['nome' => 'Novo Nome']);

    $response->assertOk()
        ->assertJson(['msg' => 'Advogado atualizado com sucesso']);

    $this->assertDatabaseHas('advogados', ['id' => $advogado->id, 'nome' => 'Novo Nome']);
});

test('remove advogado via soft delete', function () {
    $advogado = Advogado::factory()->create();

    $response = $this->deleteJson("/api/advogados/{$advogado->id}");

    $response->assertOk()->assertJson(['msg' => 'Advogado deletado com sucesso']);

    $this->assertSoftDeleted($advogado);
    $this->assertDatabaseHas('advogados', ['id' => $advogado->id]);
});
