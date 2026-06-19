<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('processos', function (Blueprint $table) {
            $table->foreignId('cliente_id')->nullable()->after('numero')->constrained('clientes');
            $table->foreignId('advogado_id')->nullable()->after('cliente_id')->constrained('advogados');
        });

        // Migra os processos já cadastrados: o que era texto livre em `cliente`/`advogado`
        // passa a apontar para um registro real em `clientes`/`advogados`, criando-o se não existir.
        foreach (DB::table('processos')->select('id', 'cliente', 'advogado')->get() as $processo) {
            $clienteId = DB::table('clientes')->where('nome', $processo->cliente)->value('id');
            if (!$clienteId) {
                $clienteId = DB::table('clientes')->insertGetId([
                    'nome' => $processo->cliente,
                    'cpf_cnpj' => 'PENDENTE-' . $processo->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $advogadoId = DB::table('advogados')->where('nome', $processo->advogado)->value('id');
            if (!$advogadoId) {
                $advogadoId = DB::table('advogados')->insertGetId([
                    'nome' => $processo->advogado,
                    'oab' => 'PENDENTE-' . $processo->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::table('processos')->where('id', $processo->id)->update([
                'cliente_id' => $clienteId,
                'advogado_id' => $advogadoId,
            ]);
        }

        Schema::table('processos', function (Blueprint $table) {
            $table->dropColumn(['cliente', 'advogado']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('processos', function (Blueprint $table) {
            $table->string('cliente')->nullable();
            $table->string('advogado')->nullable();
        });

        foreach (DB::table('processos')->select('id', 'cliente_id', 'advogado_id')->get() as $processo) {
            DB::table('processos')->where('id', $processo->id)->update([
                'cliente' => DB::table('clientes')->where('id', $processo->cliente_id)->value('nome'),
                'advogado' => DB::table('advogados')->where('id', $processo->advogado_id)->value('nome'),
            ]);
        }

        Schema::table('processos', function (Blueprint $table) {
            $table->dropForeign(['cliente_id']);
            $table->dropForeign(['advogado_id']);
            $table->dropColumn(['cliente_id', 'advogado_id']);
            $table->string('cliente')->nullable(false);
            $table->string('advogado')->nullable(false);
        });
    }
};
