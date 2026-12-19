<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('places', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category')->nullable();
            $table->string('osm_type')->nullable();
            $table->unsignedBigInteger('osm_id')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->string('source')->default('osm');
            $table->timestamps();

            $table->unique(['osm_type', 'osm_id']);
            $table->index('name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('places');
    }
};