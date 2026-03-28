<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CompanyController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;




 // Route for Public Products
Route::get('/publicProduct', [ProductController::class, 'publicProduct']);



Route::get('/products.json',[ProductController::class, 'getProductsJson']);
Route::get('products/{product:gtin}.json', [ProductController::class, 'getProductJson']);



Route::get('/login',function(){
    return view('auth.login');
});

Route::post('/login',[LoginController::class , 'login']);

Route::middleware('auth401')->group(function(){
    //Create for products 
   
    Route::put('/products/{product:gtin}/hideProduct', [ProductController::class, 'hideProduct']);
    Route::get('/products/new',[ProductController::class, 'create']);
    Route::get('/products/{product:gtin}', [ProductController::class, 'show']);


    Route::get('/companies',[CompanyController::class, 'index']);
    Route::post('/logout', [LoginController::class, 'logout']);
    Route::get('/companies/new', [CompanyController::class,  'create']);
    Route::post('/companies', [CompanyController::class, 'store'] );
    Route::get('/companies/{company}', [CompanyController::class, 'show']);
    Route::get('/companies/{company}/edit', [CompanyController::class, 'edit']);
    Route::put('/companies/{company}/update', [CompanyController::class, 'update']);
    Route::post('/companies/{company}/deactivate', [CompanyController::class, 'deactivate']);

    Route::get('/products', [ProductController::class, 'index']);
    Route::post('/products/store', [ProductController::class, 'store']);
    Route::put('/products/{product:gtin}/updateImage', [ProductController::class, 'updateImage']);
    Route::put('/products/{product:gtin}/removeImage', [ProductController::class, 'removeImage' ]);


    // Route for categories:
    Route::get('/categories', [CategoryController::class , 'index']);
    Route::get('/categories/new', [CategoryController::class, 'create']);
    Route::post('/categories/store', [CategoryController::class, 'store']);
    Route::get('/categories/{category}/edit',[CategoryController::class, 'edit']);
    Route::put('/categories/{category}/update', [CategoryController::class, 'update']);
    Route::delete('/categories/{category}/destroy', [CategoryController::class, 'destroy']);
    
   

});