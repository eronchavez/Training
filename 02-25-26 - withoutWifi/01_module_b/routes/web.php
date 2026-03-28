<?php

use App\Http\Controllers\CompanyController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/login', function () {
    return view('auth.login');
});

Route::post('/login',[LoginController::class, 'login']);


Route::middleware('auth401')->group(function(){

    Route::get('/logout', [LoginController::class, 'logout']);
    //Route for companies: 

    Route::get('/companies', [CompanyController::class, 'index']);
    Route::get( '/companies/{company}/show', [CompanyController::class, 'show']);
    Route::get('/companies/new', [CompanyController::class, 'create']);
    Route::post('/companies/store',[CompanyController::class, 'store']);
    Route::get('/companies/{company}/edit', [CompanyController::class, 'edit']);
    Route::put('/companies/{company}/update', [CompanyController::class, 'update']);
    Route::delete('/companies/{company}/delete', [CompanyController::class, 'destroy']);
    Route::get('/companies/{company}/deactivate', [CompanyController::class, 'deactivate']);
    

    //Route for Products: 
    Route::get('/products',[ProductController::class, 'index']);
    Route::get('/products/{product:gtin}',[ProductController::class, 'show']);


});