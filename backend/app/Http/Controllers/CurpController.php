<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Curp;
//TODO revisar como funciona
class CurpController extends Controller
{
    public function buscar(Request $request)
    {
        $request->validate([
            'curp' => 'required|string|size:18',
        ]);

        $persona = Curp::where('curp', $request->curp)->first();

        if (!$persona) {
            return response()->json([
                'success' => false,
                'message' => 'CURP no encontrada'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $persona
        ], 200);
    }

    public function actualizar(Request $request)
    {
        $request->validate([
            'curp'             => 'required|string|size:18',
            'nombre'           => 'required|string|min:2',
            'primer_apellido'  => 'required|string',
            'segundo_apellido' => 'required|string',
            'sexo'             => 'required|in:H,M',
            'fecha_nacimiento' => 'required|date',
        ]);

        $persona = Curp::where('curp', $request->curp)->first();

        if (!$persona) {
            return response()->json([
                'success' => false,
                'message' => 'CURP no encontrada'
            ], 404);
        }

        $persona->update($request->only([
            'nombre',
            'primer_apellido',
            'segundo_apellido',
            'sexo',
            'fecha_nacimiento',
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Datos actualizados correctamente',
            'data'    => $persona
        ], 200);
    }
}
