<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Template extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'price',
        'thumbnail_path',
        'description',
        'is_active',
        'show_on_landing',
        'sort_order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'show_on_landing' => 'boolean',
    ];

    /**
     * Ensure built-in templates (Atelier Line-Art & Ivory Latte Editorial) are registered.
     * Reassigns legacy/removed templates to the primary built-in template.
     */
    public static function ensureBuiltInTemplates(): void
    {
        $keepSlugs = ['monochrome-lineart', 'ivory-latte'];

        // Ensure the monochrome template exists first
        $monoTemplate = static::firstOrCreate(
            ['slug' => 'monochrome-lineart'],
            [
                'name'           => 'Atelier Line-Art',
                'price'          => 0,
                'thumbnail_path' => '/templates/minimal-monochrome/thumbnail.jpg',
                'description'    => 'Desain putih line-art monokrom bergaya editorial dengan ilustrasi sketsa garis romantis, ornamen botani halus, serta versi cetak fisik siap pakai.',
                'is_active'      => true,
                'show_on_landing'=> true,
                'sort_order'     => 0,
            ]
        );

        // Migrate previous 'cahya-yusuf' template record to neutral dummy slug 'ivory-latte' if present
        $legacyIvory = static::where('slug', 'cahya-yusuf')->first();
        if ($legacyIvory && ! static::where('slug', 'ivory-latte')->exists()) {
            $legacyIvory->update([
                'slug'           => 'ivory-latte',
                'name'           => 'Ivory & Latte Editorial',
                'thumbnail_path' => '/templates/ivory-latte/assets/hero-hands.jpg',
                'description'    => 'Desain undangan bernuansa Ivory & Latte editorial hangat dengan kaligrafi Alex Brush, transisi kertas sobek organik, galeri kolase parallax, RSVP modal, dan buku tamu interaktif.',
            ]);
        }

        // Ensure the Ivory & Latte Editorial template exists
        static::firstOrCreate(
            ['slug' => 'ivory-latte'],
            [
                'name'           => 'Ivory & Latte Editorial',
                'price'          => 0,
                'thumbnail_path' => '/templates/ivory-latte/assets/hero-hands.jpg',
                'description'    => 'Desain undangan bernuansa Ivory & Latte editorial hangat dengan kaligrafi Alex Brush, transisi kertas sobek organik, galeri kolase parallax, RSVP modal, dan buku tamu interaktif.',
                'is_active'      => true,
                'show_on_landing'=> true,
                'sort_order'     => 1,
            ]
        );

        // Reassign any invitations/orders still pointing to legacy/non-built-in templates
        $otherIds = static::whereNotIn('slug', $keepSlugs)->pluck('id');
        if ($otherIds->isNotEmpty()) {
            \App\Models\Invitation::whereIn('template_id', $otherIds)
                ->update(['template_id' => $monoTemplate->id]);
            \App\Models\Order::whereIn('template_id', $otherIds)
                ->update(['template_id' => $monoTemplate->id]);
            static::whereIn('id', $otherIds)->delete();
        }

        // Keep primary built-in templates active on creation/sync
        $monoTemplate->update(['is_active' => true, 'show_on_landing' => true]);
    }
}
