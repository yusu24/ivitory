<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('guests', 'side')) {
            Schema::table('guests', function (Blueprint $table) {
                $table->string('side', 20)->default('both')->after('category');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('guests', 'side')) {
            Schema::table('guests', function (Blueprint $table) {
                $table->dropColumn('side');
            });
        }
    }
};
