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
        if (!Schema::hasTable('applications')) {
            Schema::create('applications', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('advertisement_id');
                $table->unsignedBigInteger('people_id');
                $table->unique(['advertisement_id', 'people_id']);
                $table->foreign('advertisement_id')->references('id')->on('advertisements')->onDelete('cascade');
                $table->foreign('people_id')->references('id')->on('people')->onDelete('cascade');
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
