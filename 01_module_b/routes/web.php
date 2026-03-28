<?php

use App\Http\Controllers\CompanyController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/login', function () {
    return view('auth.login');
});

Route::post('/login', [LoginController::class, 'login']);

Route::middleware('auth.401')->group(function(){

    Route::post('logout', [LoginController::class, 'logout']);

    Route::get('/companies', [CompanyController::class, 'index']);

    Route::get('/companies/new', [CompanyController::class, 'create']);

    Route::post('/companies', [CompanyController::class, 'store']);

    Route::get('companies/{company}', [CompanyController::class, 'show']);

    Route::get('companies/{company}/edit', [CompanyController::class, 'edit']);

    Route::put('companies/{company}', [CompanyController::class, 'update']);

    Route::put('companies/{company}/deactivate', [CompanyController::class, 'deactivate']);


    // show all products
    Route::get('products', [ProductController::class, 'index']);
    Route::get('/products/new', [ProductController::class, 'create']);
    Route::get('products/{product:gtin}', [ProductController::class, 'show']);

   

    Route::post('/products', [ProductController::class, 'store']);
    Route::put('/products/{product:gtin}/update-image', [ProductController::class, 'updateImage']);
    Route::put('/products/{product:gtin}/remove-image', [ProductController::class, 'removeImage']);
    Route::put('/products/{product:gtin}/hide', [ProductController::class, 'hideProduct']);
    Route::delete('/products/{product:gtin}/delete', [ProductController::class, 'destroy']);
    

});