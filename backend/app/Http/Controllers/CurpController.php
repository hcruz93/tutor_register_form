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

    public function crear(Request $request)
    {
        $validated = $request->validate([
            'curp'             => ['required', 'string', 'size:18',
                                  'regex:/^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}$/',
                                  'unique:curps,curp'],
            'nombre'           => ['required', 'string', 'min:2', 'max:100'],
            'primer_apellido'  => ['required', 'string', 'max:100'],
            'segundo_apellido' => ['required', 'string', 'max:100'],
            'sexo'             => ['required', 'in:H,M'],
            'fecha_nacimiento' => ['required', 'date', 'before:today'],
        ], [
            'curp.unique' => 'Esta CURP ya está registrada. Usa la opción "Existente".',
        ]);

        $validated['entidad_nacimiento'] = substr($validated['curp'], 11, 2);

        $tutor = Curp::create($validated);

        return response()->json([
            'message' => 'Tutor registrado correctamente',
            'data'    => $tutor,
        ], 201);
    }

    public function eliminar($curp)
    {
        $tutor = Curp::where('curp', $curp)->first();

        if (!$tutor) {
            return response()->json([
                'message' => 'No se encontró la CURP.',
            ], 404);
        }

        try {
            $tutor->delete();
        } catch (QueryException $e) {
            // Por ejemplo, si otra tabla tiene registros ligados a este tutor
            return response()->json([
                'message' => 'No se puede eliminar: el tutor tiene registros relacionados.',
            ], 409);
        }

        return response()->json([
            'message' => 'Tutor eliminado correctamente',
        ]);
    }
}
