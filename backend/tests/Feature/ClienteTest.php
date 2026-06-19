<?php

use App\Models\Cliente;

test('lista clientes de forma paginada', function () {
    Cliente::factory()->count(3)->create();

    $response = $this->getJson('/api/clientes');

    $response->assertOk()
        ->assertJsonStructure([
            'msg',
            'data' => ['data', 'current_page', 'per_page', 'total'],
        ]);
});

test('cria cliente com sucesso', function () {
    $dados = Cliente::factory()->make()->only(['nome', 'cpf_cnpj', 'email', 'telefone']);

    $response = $this->postJson('/api/clientes', $dados);

    $response->assertOk()
        ->assertJson(['msg' => 'Cliente criado com sucesso']);

    $this->assertDatabaseHas('clientes', ['cpf_cnpj' => $dados['cpf_cnpj']]);
});

test('rejeita criação de cliente com campo não esperado', function () {
    $dados = Cliente::factory()->make()->only(['nome', 'cpf_cnpj', 'email', 'telefone']);
    $dados['observacao'] = 'campo que não deveria existir';

    $response = $this->postJson('/api/clientes', $dados);

    $response->assertStatus(422)
        ->assertJsonValidationErrors('observacao');

    $this->assertDatabaseMissing('clientes', ['cpf_cnpj' => $dados['cpf_cnpj']]);
});

test('rejeita criação de cliente sem campos obrigatórios', function () {
    $response = $this->postJson('/api/clientes', []);

    $response->assertStatus(422)
        ->assertJsonValidationErrors(['nome', 'cpf_cnpj']);
});

test('rejeita criação de cliente com cpf_cnpj duplicado', function () {
    $existente = Cliente::factory()->create();

    $dados = Cliente::factory()->make(['cpf_cnpj' => $existente->cpf_cnpj])
        ->only(['nome', 'cpf_cnpj', 'email', 'telefone']);

    $response = $this->postJson('/api/clientes', $dados);

    $response->assertStatus(422)
        ->assertJsonValidationErrors('cpf_cnpj');
});

test('atualiza cliente existente', function () {
    $cliente = Cliente::factory()->create();

    $response = $this->putJson("/api/clientes/{$cliente->id}", ['nome' => 'Novo Nome']);

    $response->assertOk()
        ->assertJson(['msg' => 'Cliente atualizado com sucesso']);

    $this->assertDatabaseHas('clientes', ['id' => $cliente->id, 'nome' => 'Novo Nome']);
});

test('remove cliente via soft delete', function () {
    $cliente = Cliente::factory()->create();

    $response = $this->deleteJson("/api/clientes/{$cliente->id}");

    $response->assertOk()->assertJson(['msg' => 'Cliente deletado com sucesso']);

    $this->assertSoftDeleted($cliente);
    $this->assertDatabaseHas('clientes', ['id' => $cliente->id]);
});
