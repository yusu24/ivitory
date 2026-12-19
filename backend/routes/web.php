<?php

use App\Http\Controllers\Public\SpaController;
use Illuminate\Support\Facades\Route;

Route::get('/{any?}', [SpaController::class, 'index'])
    ->where('any', '^(?!api|sanctum|storage|up).*$');
