<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('report_matches', function (Blueprint $table) {
            $table->text('claim_answer')->nullable();
            $table->timestamp('claimed_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('report_matches', function (Blueprint $table) {
            $table->dropColumn(['claim_answer', 'claimed_at']);
        });
    }
}; 