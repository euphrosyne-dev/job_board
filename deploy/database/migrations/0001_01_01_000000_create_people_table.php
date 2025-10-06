<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (!Schema::hasTable('people')) {
            Schema::create('people', function (Blueprint $table) {
                $table->id();
                $table->string('first_name');
                $table->string('last_name');
                $table->enum('gender', ['MALE', 'FEMALE', 'UNDEFINED']);
                $table->date('birthday');
                $table->string('email')->unique();
                $table->string('password');
                $table->string('phone')->nullable(); // ← souvent optionnel
                $table->string('country');
                $table->string('city');
                $table->string('region')->nullable();
                $table->string('zip_code')->nullable();
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('people');
    }
};
