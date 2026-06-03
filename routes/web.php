<?php

use App\Http\Controllers\PostsController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TodoModelController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

Route::get('/', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/posts',[PostsController::class,'index'])->name('todo.post');
Route::get('/todolist',[TodoModelController::class,'index'])->name('todo.read');
Route::post('/todolist',[TodoModelController::class,'store'])->name('todo.post');
Route::get('/todolist/todoview/api/{id}',[TodoModelController::class,'viewproductapi'])->name('todoviewapi.read');
Route::get('/todolist/todoview/{id}',[TodoModelController::class,'viewproduct'])->name('todoview.read');
Route::post('/todolist',[TodoModelController::class,'store'])->name('todo.store');
Route::get('/products',[TodoModelController::class,'prod'])->name('todo.prod');
Route::get('/todolist/add',[TodoModelController::class,'create'])->name('todo.create');
// Route::get('/todolist/add',[TodoModelController::class,'add'])->name('todo.add');
Route::get('/todolist/{todo}',[TodoModelController::class,'edit'])->name('todo.edit');
Route::put('/todolist/{todoModel}',[TodoModelController::class,'update'])->name('todo.update');
Route::delete('/todolist/{todoModel}',[TodoModelController::class,'delete'])->name('todo.delete');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
