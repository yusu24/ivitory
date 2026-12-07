<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('rsvp_entries', 'source')) {
            Schema::table('rsvp_entries', function (Blueprint $table) {
                $table->string('source', 30)->default('web')->after('message');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('rsvp_entries', 'source')) {
            Schema::table('rsvp_entries', function (Blueprint $table) {
                $table->dropColumn('source');
            });
        }
    }
};
