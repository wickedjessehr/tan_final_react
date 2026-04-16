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
        if (! Schema::hasTable('orders')) {
            Schema::create('orders', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->string('order_number')->unique();
                $table->string('customer_name');
                $table->string('email');
                $table->string('phone');
                $table->string('address');
                $table->string('city');
                $table->string('province');
                $table->string('zip_code');
                $table->string('region');
                $table->text('notes')->nullable();
                $table->string('payment_method');
                $table->string('status')->default('Pending');
                $table->unsignedInteger('subtotal');
                $table->unsignedInteger('shipping_fee')->default(0);
                $table->unsignedInteger('tax')->default(0);
                $table->unsignedInteger('total');
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
