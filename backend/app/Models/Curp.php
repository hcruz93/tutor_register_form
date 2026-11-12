<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Curp extends Model
{
  protected $table = 'curps';
  public $timestamps = false;
  protected $fillable = [
        'curp',
        'nombre',
        'primer_apellido',
        'segundo_apellido',
        'fecha_nacimiento',
        'sexo',
        'entidad_nacimiento',
        'nacionalidad',
  ];
}
