<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StorefrontController::class, 'landing'])->name('home');
Route::get('/track/{orderNumber}', [StorefrontController::class, 'track'])->name('track');
Route::get('/shop', [StorefrontController::class, 'listing'])->name('shop');
Route::get('/products/{product:slug}', [StorefrontController::class, 'product'])->name('products.show');
Route::middleware('prevent.admin.cart')->get('/cart', [StorefrontController::class, 'cart'])->name('cart');
Route::middleware('prevent.admin.cart')->post('/cart', [CartController::class, 'store'])->name('cart.store');
Route::middleware('prevent.admin.cart')->patch('/cart/{product}', [CartController::class, 'update'])->name('cart.update');
Route::middleware('prevent.admin.cart')->delete('/cart/{product}', [CartController::class, 'destroy'])->name('cart.destroy');

Route::middleware('auth')->group(function () {
    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout');
    Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
    Route::get('/orders/{order}/confirmation', [StorefrontController::class, 'confirmation'])->name('orders.confirmation');
Route::get('/dashboard', fn () => redirect()->route('profile.orders'))->name('dashboard');
Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
Route::get('/profile/orders', [ProfileController::class, 'orders'])->name('profile.orders');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    Route::post('/products', [ProductController::class, 'store'])->name('products.store');
    Route::put('/products/{product}', [ProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
    Route::patch('/products/{product}/availability', [ProductController::class, 'toggleAvailability'])->name('products.availability');
    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.status');
});

require __DIR__.'/auth.php';
