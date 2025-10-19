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
                $table->foreignId('advertisement_id')->constrained('advertisements')->cascadeOnDelete();
                $table->foreignId('people_id')->constrained('people')->cascadeOnDelete();
                $table->string('cv_path')->nullable();
                $table->string('applicant_first_name');
                $table->string('applicant_last_name');
                $table->string('applicant_email');
                $table->string('applicant_phone')->nullable();
                $table->string('applicant_country');
                $table->string('applicant_city');
                $table->string('applicant_region')->nullable();
                $table->string('applicant_zip_code')->nullable();
                $table->string('applicant_gender')->nullable();
                $table->date('applicant_birthday')->nullable();
                $table->unique(['advertisement_id', 'people_id']);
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
