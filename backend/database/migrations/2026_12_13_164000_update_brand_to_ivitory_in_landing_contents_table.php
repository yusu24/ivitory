<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('landing_contents')) {
            return;
        }

        DB::table('landing_contents')->update([
            'site_name' => 'Ivitory',
            'logo_path' => 'brand/ivitory-logo-color.png',
            'favicon_path' => 'brand/ivitory-favicon.png',
            'updated_at' => now(),
        ]);
    }

    public function down(): void
    {
        if (! Schema::hasTable('landing_contents')) {
            return;
        }

        DB::table('landing_contents')->update([
            'site_name' => 'Invitory',
            'logo_path' => 'brand/aeFZ5C3G4NYUdiDISxtfu2Www7nZ06izGgLkTvTE.png',
            'favicon_path' => 'brand/YzREQjuI8PI73vMoG0mZH1ssJ6623h4565PTClMO.png',
            'updated_at' => now(),
        ]);
    }
};
