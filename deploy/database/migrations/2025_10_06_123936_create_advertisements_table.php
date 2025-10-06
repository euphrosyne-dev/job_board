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
        if (!Schema::hasTable('advertisements')) {
            Schema::create('advertisements', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('company_id');
                $table->string('name');
                $table->text('description');
                $table->string('country');
                $table->string('city');
                $table->string('region');
                $table->enum('remote_work', ['UNKNOWN', 'FULL', 'HYBRID', 'NONE']);
                $table->enum('job_type', ['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE']);
                $table->integer('salary');
                $table->foreign('company_id')->references('id')->on('companies');
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('advertisements');
    }
};
