<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CurpController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::post('/curp/buscar', [CurpController::class, 'buscar']);//TODO revisar como funciona
Route::put('/curp/actualizar', [CurpController::class, 'actualizar']);//TODO revisar como funciona
Route::post('/curp/crear', [CurpController::class, 'crear']); // 👈 nueva
Route::delete('/curp/eliminar/{curp}', [CurpController::class, 'eliminar']);