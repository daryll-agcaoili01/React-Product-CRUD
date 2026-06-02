<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('todo_models', function (Blueprint $table) {
            $table->id();
            $table->string('img')->default("https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp");
            $table->string('product_name')->default('Product Name');
            $table->text('desc')->default('A card component has a figure, a body part, and inside body there are title and actions parts');
            $table->boolean('is_new')->default(true);
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('todo_models');
    }
};
