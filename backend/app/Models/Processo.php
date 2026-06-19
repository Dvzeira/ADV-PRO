<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Processo extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'numero',
        'data_abertura',
        'descricao',
        'cliente_id',
        'advogado_id',
        'uf'
    ];

    public function andamentos() {
        return $this->hasMany(Andamento::class);
    }

    public function cliente() {
        return $this->belongsTo(Cliente::class);
    }

    public function advogado() {
        return $this->belongsTo(Advogado::class);
    }
}
