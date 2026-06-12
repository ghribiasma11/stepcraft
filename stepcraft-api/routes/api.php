<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\EmbedController;
use App\Http\Controllers\GuideController;
use App\Http\Controllers\StepController;
use Illuminate\Support\Facades\Route;

Route::get('/v1/embed/guide/{token}', [EmbedController::class, 'show']);

Route::prefix('v1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->scopeBindings()->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);

        Route::apiResource('guides', GuideController::class);

        Route::post('/guides/{guide}/steps', [StepController::class, 'store']);
        Route::put('/guides/{guide}/steps/{step}', [StepController::class, 'update']);
        Route::delete('/guides/{guide}/steps/{step}', [StepController::class, 'destroy']);
    });
});
