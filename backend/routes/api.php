<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DemoController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\AnalyzerController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::post('/demo-request', [DemoController::class, 'store']);
Route::post('/newsletter', [NewsletterController::class, 'subscribe']);

Route::post('/analyze-results', [AnalyzerController::class, 'uploadAndAnalyze']);

Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/user', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
