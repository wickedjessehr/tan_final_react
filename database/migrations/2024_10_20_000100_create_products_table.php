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
        if (! Schema::hasTable('products')) {
            Schema::create('products', function (Blueprint $table) {
                $table->id();
                $table->foreignId('category_id')->constrained()->cascadeOnDelete();
                $table->string('name');
                $table->string('slug')->unique();
                $table->string('brand');
                $table->string('sku')->nullable()->unique();
                $table->text('description');
                $table->json('specs')->nullable();
                $table->string('icon', 10)->default('🎵');
                $table->string('image_path')->nullable();
                $table->unsignedInteger('price');
                $table->unsignedInteger('compare_at_price')->nullable();
                $table->unsignedInteger('stock')->default(0);
                $table->boolean('is_available')->default(true);
                $table->boolean('is_featured')->default(false);
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
