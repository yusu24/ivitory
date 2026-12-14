<?php

namespace Tests\Feature;

use App\Models\Invitation;
use App\Models\Template;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class DuplicateInvitationTest extends TestCase
{
    use RefreshDatabase;

    public function test_superadmin_can_duplicate_invitation_with_media_and_relations(): void
    {
        Storage::fake('public');

        $superadmin = User::factory()->create(['role' => 'superadmin']);
        $customer = User::factory()->create(['role' => 'user']);
        $template = Template::create([
            'name' => 'Ivory & Latte Editorial',
            'slug' => 'ivory-latte',
            'price' => 150000,
            'is_active' => true,
        ]);

        Storage::disk('public')->put('invitations/cover_orig.jpg', 'cover-bytes');
        Storage::disk('public')->put('invitations/moment_bg_orig.jpg', 'moment-bytes');
        Storage::disk('public')->put('music/song_orig.mp3', 'music-bytes');
        Storage::disk('public')->put('gallery/photo_orig.jpg', 'gallery-bytes');

        $source = Invitation::create([
            'user_id' => $superadmin->id,
            'template_id' => $template->id,
            'slug' => 'yusuf-nabilla',
            'groom_name' => 'Yusuf',
            'groom_nickname' => 'Yusuf',
            'bride_name' => 'Nabilla',
            'bride_nickname' => 'Nabilla',
            'cover_photo_path' => 'invitations/cover_orig.jpg',
            'music_path' => 'music/song_orig.mp3',
            'opening_text' => 'Assalamualaikum',
            'custom_texts' => ['gift_button_label' => 'Kirim Hadiah'],
            'photo_settings' => [
                'cover' => ['x' => 40, 'y' => 60, 'scale' => 100, 'fit' => 'cover', 'grayscale' => false],
                'moment_bg_path' => 'invitations/moment_bg_orig.jpg',
            ],
            'akad_date' => '2026-10-24',
            'akad_time' => '08:00',
            'akad_location' => 'Masjid Agung',
            'is_published' => true,
        ]);
        $source->forceFill(['views_count' => 42])->save();

        $source->loveStoryItems()->create([
            'item_date' => '2024-01-01',
            'title' => 'First Meet',
            'story' => 'Met in Jakarta.',
            'order_index' => 0,
        ]);
        $source->bankAccounts()->create([
            'type' => 'bank',
            'bank_name' => 'BCA',
            'account_number' => '1234567890',
            'account_holder' => 'Yusuf',
            'order_index' => 0,
        ]);
        $source->galleryPhotos()->create([
            'photo_path' => 'gallery/photo_orig.jpg',
            'caption' => 'Prewedding',
            'order_index' => 0,
        ]);

        $response = $this->actingAs($superadmin)->postJson("/api/admin/invitations/{$source->id}/duplicate", [
            'slug' => 'andi-sari',
            'user_id' => $customer->id,
            'groom_name' => 'Andi Pratama',
            'groom_nickname' => 'Andi',
            'bride_name' => 'Sari Dewi',
            'bride_nickname' => 'Sari',
            'is_published' => false,
            'copy_media' => true,
            'copy_gallery' => true,
            'copy_love_story' => true,
            'copy_bank_accounts' => true,
        ]);

        $response->assertCreated();
        $response->assertJsonPath('data.slug', 'andi-sari');
        $response->assertJsonPath('data.owner.id', $customer->id);
        $response->assertJsonPath('data.template.id', $template->id);
        $response->assertJsonPath('data.views_count', 0);
        $response->assertJsonPath('data.is_published', false);
        $response->assertJsonPath('data.custom_texts.gift_button_label', 'Kirim Hadiah');

        $copy = Invitation::where('slug', 'andi-sari')->firstOrFail();
        $this->assertNotEquals($source->cover_photo_path, $copy->cover_photo_path);
        $this->assertNotEquals($source->music_path, $copy->music_path);
        $this->assertNotEquals(
            $source->photo_settings['moment_bg_path'],
            $copy->photo_settings['moment_bg_path']
        );
        Storage::disk('public')->assertExists($copy->cover_photo_path);
        Storage::disk('public')->assertExists($copy->music_path);
        Storage::disk('public')->assertExists($copy->photo_settings['moment_bg_path']);

        $this->assertCount(1, $copy->loveStoryItems);
        $this->assertCount(1, $copy->bankAccounts);
        $this->assertCount(1, $copy->galleryPhotos);
        $this->assertNotEquals(
            $source->galleryPhotos->first()->photo_path,
            $copy->galleryPhotos->first()->photo_path
        );
        Storage::disk('public')->assertExists($copy->galleryPhotos->first()->photo_path);
    }

    public function test_non_superadmin_cannot_duplicate_invitation(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $customer = User::factory()->create(['role' => 'user']);

        $source = Invitation::create([
            'user_id' => $customer->id,
            'slug' => 'demo-couple',
            'groom_name' => 'Budi',
            'bride_name' => 'Ani',
            'akad_date' => '2026-10-24',
            'akad_time' => '08:00',
            'akad_location' => 'Masjid',
        ]);

        $this->actingAs($admin)
            ->postJson("/api/admin/invitations/{$source->id}/duplicate")
            ->assertForbidden();

        $this->actingAs($customer)
            ->postJson("/api/admin/invitations/{$source->id}/duplicate")
            ->assertForbidden();
    }

    public function test_duplicate_generates_unique_slug_when_omitted(): void
    {
        $superadmin = User::factory()->create(['role' => 'superadmin']);

        $source = Invitation::create([
            'user_id' => $superadmin->id,
            'slug' => 'yusuf-cahya',
            'groom_name' => 'Yusuf',
            'bride_name' => 'Cahya',
            'akad_date' => '2026-10-24',
            'akad_time' => '08:00',
            'akad_location' => 'Masjid',
        ]);

        $this->actingAs($superadmin)
            ->postJson("/api/admin/invitations/{$source->id}/duplicate")
            ->assertCreated()
            ->assertJsonPath('data.slug', 'yusuf-cahya-copy');

        $this->actingAs($superadmin)
            ->postJson("/api/admin/invitations/{$source->id}/duplicate")
            ->assertCreated()
            ->assertJsonPath('data.slug', 'yusuf-cahya-copy-2');
    }
}
