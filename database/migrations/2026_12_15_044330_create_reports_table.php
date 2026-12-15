<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration{
    public function up(): void{
        Schema::create('reports', function (Blueprint $table) {
            $table->id();

            // Links the report to the student who posted it
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // Core report details
            $table->string('type');                     // 'lost' or 'found'
            $table->string('title');                    // e.g. "Black wallet"
            $table->text('description');
            $table->string('category');
            $table->string('photo_path')->nullable();
            $table->date('event_date');                 // When lost or found

            // Location and OpenStreetMap data
            $table->string('place_name');               // Where
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->string('osm_type')->nullable();
            $table->unsignedBigInteger('osm_id')->nullable();

            // Verification and status
            $table->string('private_detail')->nullable(); // Secret clue
            $table->string('status')->default('open');    // 'open' or 'returned'

            $table->timestamps();
        });
    }

    public function down(): void{
        Schema::dropIfExists('reports');
    }
};