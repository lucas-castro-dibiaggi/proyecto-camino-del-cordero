<?php

use Illuminate\Support\Facades\Route;
use App\Models\Licencia;
use Illuminate\Http\Request;

// Ruta para la página de licencias
Route::get('/licencias', function () {
    return view('licencias');
});

// Ruta para que JTable obtenga los datos
Route::POST('/licencias/list', function () {
    $licencias = App\Models\Licencia::all()->map(function($licencia) {
        return [
            'id' => $licencia->id,
            'suboficial' => $licencia->suboficial,
            'tipo' => $licencia->tipo,
            'fecha_inicio' => $licencia->fecha_inicio->format('Y-m-d'),
            'fecha_fin' => $licencia->fecha_fin->format('Y-m-d'),
        ];
    });

    return response()->json([
        'Result' => 'OK',
        'Records' => $licencias
    ]);
});
        
