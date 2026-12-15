<?php

use App\Http\Controllers\MobilityController;
use Illuminate\Support\Facades\Route;

Route::get('/', [MobilityController::class, 'index'])->name('mobility.index');

Route::get('/login', [MobilityController::class, 'auth'])->name('login');
Route::post('/login', [MobilityController::class, 'login'])->name('login.post');

Route::get('/register', [MobilityController::class, 'auth'])->name('register');
Route::post('/register', [MobilityController::class, 'register'])->name('register.post');

Route::post('/logout', [MobilityController::class, 'logout'])->name('logout');

Route::get('/admin/roles', [MobilityController::class, 'roleSettings'])->name('admin.roles');
Route::post('/admin/roles/{id}', [MobilityController::class, 'updateUserRole'])->name('admin.roles.update');

Route::prefix('api')->group(function () {
    Route::get('/programs', [MobilityController::class, 'apiPrograms'])->name('api.programs');
    Route::get('/universities', [MobilityController::class, 'apiUniversities'])->name('api.universities');
    Route::get('/alumni', [MobilityController::class, 'apiAlumni'])->name('api.alumni');
});
