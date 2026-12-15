<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('report_matches', function (Blueprint $table) {
            $table->id();

            $table->foreignId('lost_report_id')->constrained('reports')->cascadeOnDelete();
            $table->foreignId('found_report_id')->constrained('reports')->cascadeOnDelete();

            $table->unsignedTinyInteger('score');         // 0 to 100
            $table->string('status')->default('pending'); // pending, confirmed, rejected

            $table->timestamps();

            // The same pair can only be matched once
            $table->unique(['lost_report_id', 'found_report_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('report_matches');
    }
};