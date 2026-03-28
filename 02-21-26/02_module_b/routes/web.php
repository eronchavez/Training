<?php

use App\Http\Controllers\CompanyController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;


Route::get('/publicProduct', [ProductController::class, 'publicIndex']);
Route::get('products.json',[ProductController::class, 'getProductsJson']);

Route::get('/login',function(){
    return view('auth.login');
});

Route::post('/login',[LoginController::class , 'login']);

Route::middleware('auth401')->group(function(){

    Route::get('/companies',[CompanyController::class, 'index']);
    Route::post('/logout', [LoginController::class, 'logout']);
    Route::get('/companies/new', [CompanyController::class,  'create']);
    Route::post('/companies', [CompanyController::class, 'store'] );
    Route::get('/companies/{company}', [CompanyController::class, 'show']);
    Route::get('/companies/{company}/edit', [CompanyController::class, 'edit']);
    Route::put('/companies/{company}', [CompanyController::class, 'update']);
    Route::post('/companies/{company}/deactivate', [CompanyController::class, 'deactivate']);

    Route::get('products.json', [ProductController::class, 'getProductsJson']);
    Route::get('/products/{product:gtin}.json', [ProductController::class, 'getProductJson']);

});