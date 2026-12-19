<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('reports', function (Blueprint $table) {
            $table->index('user_id');
            $table->index('event_date');
            $table->index('created_at');
            $table->index(['type', 'status', 'category']);
        });

        Schema::table('report_matches', function (Blueprint $table) {
            $table->index('found_report_id');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::table('reports', function (Blueprint $table) {
            $table->dropIndex(['user_id']);
            $table->dropIndex(['event_date']);
            $table->dropIndex(['created_at']);
            $table->dropIndex(['type', 'status', 'category']);
        });

        Schema::table('report_matches', function (Blueprint $table) {
            $table->dropIndex(['found_report_id']);
            $table->dropIndex(['status']);
        });
    }
};