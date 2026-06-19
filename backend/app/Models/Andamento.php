<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\Processo;

class Andamento extends Model
{
    use HasFactory, SoftDeletes;

     protected $fillable = [
        'processo_id',
        'data',
        'descricao'
    ];  

    public function processo() {
        return $this->belongsTo(Processo::class);
    }
}