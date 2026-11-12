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
}
