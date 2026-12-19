<?php

namespace Tests\Feature;

use App\Models\Invitation;
use App\Models\Template;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class InvitationShareMetaTest extends TestCase
{
    use RefreshDatabase;

    public function test_invitation_page_injects_open_graph_image_and_title(): void
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);
        $template = Template::create([
            'name' => 'Ivory & Latte Editorial',
            'slug' => 'ivory-latte',
            'price' => 150000,
            'is_active' => true,
        ]);

        Storage::disk('public')->put('invitations/cover_sample.jpg', 'fake-image');

        $invitation = Invitation::create([
            'user_id' => $user->id,
            'template_id' => $template->id,
            'slug' => 'cahya-yusuf',
            'groom_name' => 'M Yusuf Effendi',
            'groom_nickname' => 'Yusuf',
            'bride_name' => 'Nor Nabila',
            'bride_nickname' => 'Nabila',
            'cover_photo_path' => 'invitations/cover_sample.jpg',
            'opening_text' => 'Assalamualaikum',
            'akad_date' => '2026-10-24',
            'akad_time' => '08:00',
            'akad_location' => 'Masjid Agung',
            'is_published' => true,
        ]);

        $response = $this->get('/cahya-yusuf?to=Bpk.%20Ahmad');
        $response->assertOk();
        $response->assertSee('Undangan Pernikahan — Nabila &amp; Yusuf', false);
        $response->assertSee('property="og:image"', false);
        $response->assertSee('/storage/invitations/cover_sample.jpg', false);
        $response->assertSee('Kepada Yth. Bpk. Ahmad', false);

        Storage::disk('public')->put('invitations/share_thumbnail_custom.jpg', 'custom-share-bytes');
        $invitation->update([
            'photo_settings' => [
                'share_thumbnail_path' => 'invitations/share_thumbnail_custom.jpg',
            ],
        ]);

        $customResp = $this->get('/cahya-yusuf');
        $customResp->assertOk();
        $customResp->assertSee('/storage/invitations/share_thumbnail_custom.jpg', false);
    }

    public function test_owner_can_upload_and_delete_share_thumbnail_slot(): void
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);
        $template = Template::create([
            'name' => 'Ivory & Latte Editorial',
            'slug' => 'ivory-latte',
            'price' => 150000,
            'is_active' => true,
        ]);

        $invitation = Invitation::create([
            'user_id' => $user->id,
            'template_id' => $template->id,
            'slug' => 'acara-kita',
            'groom_name' => 'Yusuf',
            'bride_name' => 'Nabila',
            'opening_text' => 'Assalamualaikum',
            'akad_date' => '2026-10-24',
            'akad_time' => '08:00',
            'akad_location' => 'Masjid Agung',
            'is_published' => true,
        ]);

        $upload = $this->actingAs($user)
            ->postJson("/api/admin/invitations/{$invitation->id}/photo/share_thumbnail", [
                'photo' => UploadedFile::fake()->image('couple.png', 800, 600),
            ]);

        $upload->assertOk();
        $invitation->refresh();
        $storedPath = $invitation->photo_settings['share_thumbnail_path'] ?? null;
        $this->assertNotNull($storedPath);
        Storage::disk('public')->assertExists($storedPath);

        $delete = $this->actingAs($user)
            ->deleteJson("/api/admin/invitations/{$invitation->id}/photo/share_thumbnail");

        $delete->assertOk();
        $invitation->refresh();
        $this->assertArrayNotHasKey('share_thumbnail_path', $invitation->photo_settings ?? []);
        Storage::disk('public')->assertMissing($storedPath);
    }
}
