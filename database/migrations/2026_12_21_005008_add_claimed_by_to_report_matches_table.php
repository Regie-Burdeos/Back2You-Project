<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('report_matches', function (Blueprint $table) {
            $table->string('claimed_by')->default('owner');
        });
    }

    public function down(): void
    {
        Schema::table('report_matches', function (Blueprint $table) {
            $table->dropColumn('claimed_by');
        });
    }
};