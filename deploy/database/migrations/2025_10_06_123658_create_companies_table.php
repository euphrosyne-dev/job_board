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
        if (!Schema::hasTable('companies')) {
            Schema::create('companies', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('email')->nullable()->unique();
                $table->string('password')->nullable();
                $table->json('activities')->nullable();
                $table->text('description')->nullable();
                $table->text('location');
                $table->integer('employees_number')->nullable();
                $table->float('rating')->nullable();
                $table->text('website_url')->nullable();
                // new ownership + invite
                $table->foreignId('owner_people_id')->nullable()->constrained('people')->nullOnDelete();
                $table->string('invite_code', 16)->nullable()->unique();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('company_people')) {
            Schema::create('company_people', function (Blueprint $table) {
                $table->id();
                $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
                $table->foreignId('people_id')->constrained('people')->cascadeOnDelete();
                $table->timestamps();
                $table->unique(['company_id', 'people_id']);
                $table->unique('people_id'); // one person -> one company
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('company_people');
        Schema::dropIfExists('companies');
    }
};
