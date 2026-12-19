<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\InvitationResource;
use App\Models\Invitation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;

class InvitationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $invitations = $user->isAdmin()
            ? Invitation::with(['user', 'template'])->latest()->get()
            : $user->invitations()->with('template')->latest()->get();

        return InvitationResource::collection($invitations);
    }

    public function store(Request $request)
    {
        $this->authorize('create', Invitation::class);

        $data = $this->validateData($request);

        $invitation = $request->user()->invitations()->create($data);
        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return new InvitationResource($invitation);
    }

    public function show(Request $request, Invitation $invitation)
    {
        $this->authorize('view', $invitation);

        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return new InvitationResource($invitation);
    }

    public function update(Request $request, Invitation $invitation)
    {
        $this->authorize('update', $invitation);

        $data = $this->validateData($request, $invitation);

        // Preserve existing template_id if not explicitly sent or empty
        if (empty($data['template_id'])) {
            unset($data['template_id']);
        }

        // Merge custom_texts & photo_settings if provided
        if (isset($data['custom_texts']) && is_array($data['custom_texts'])) {
            $data['custom_texts'] = array_merge($invitation->custom_texts ?? [], $data['custom_texts']);
        }
        if (isset($data['photo_settings']) && is_array($data['photo_settings'])) {
            $data['photo_settings'] = array_merge($invitation->photo_settings ?? [], $data['photo_settings']);
        }

        $invitation->update($data);
        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return new InvitationResource($invitation);
    }

    public function destroy(Request $request, Invitation $invitation)
    {
        $this->authorize('delete', $invitation);

        foreach (['cover_photo_path', 'hero_photo_path', 'bride_photo_path', 'groom_photo_path', 'music_path'] as $col) {
            if ($invitation->{$col}) {
                Storage::disk('public')->delete($invitation->{$col});
            }
        }
        foreach (['moment_bg_path', 'cover_video_path', 'venue_illustration_path', 'floral_ornament_path', 'share_thumbnail_path'] as $settingKey) {
            $path = $invitation->photo_settings[$settingKey] ?? null;
            if ($path) {
                Storage::disk('public')->delete($path);
            }
        }

        $invitation->delete();

        return response()->json(['message' => 'Invitation deleted']);
    }

    public function duplicate(Request $request, Invitation $invitation)
    {
        abort_unless(
            $request->user()?->isSuperAdmin(),
            403,
            'Hanya Super Admin yang dapat menduplikasi undangan.'
        );

        $data = $request->validate([
            'slug' => [
                'nullable',
                'string',
                'min:3',
                'max:100',
                'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/',
                'unique:invitations,slug',
            ],
            'user_id' => ['nullable', 'integer', 'exists:users,id'],
            'groom_name' => ['nullable', 'string', 'max:150'],
            'groom_nickname' => ['nullable', 'string', 'max:50'],
            'bride_name' => ['nullable', 'string', 'max:150'],
            'bride_nickname' => ['nullable', 'string', 'max:50'],
            'is_published' => ['sometimes', 'boolean'],
            'copy_media' => ['sometimes', 'boolean'],
            'copy_gallery' => ['sometimes', 'boolean'],
            'copy_love_story' => ['sometimes', 'boolean'],
            'copy_bank_accounts' => ['sometimes', 'boolean'],
        ]);

        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts']);

        $slug = ! empty($data['slug'])
            ? $data['slug']
            : $this->generateUniqueCopySlug($invitation->slug);

        $copyMedia = array_key_exists('copy_media', $data) ? (bool) $data['copy_media'] : true;
        $copyGallery = array_key_exists('copy_gallery', $data) ? (bool) $data['copy_gallery'] : true;
        $copyLoveStory = array_key_exists('copy_love_story', $data) ? (bool) $data['copy_love_story'] : true;
        $copyBankAccounts = array_key_exists('copy_bank_accounts', $data) ? (bool) $data['copy_bank_accounts'] : true;

        $copiedFiles = [];
        $disk = Storage::disk('public');

        $copyPublicFile = function (?string $sourcePath, string $prefix) use ($disk, &$copiedFiles): ?string {
            if (! $sourcePath || ! $disk->exists($sourcePath)) {
                return null;
            }
            $ext = pathinfo($sourcePath, PATHINFO_EXTENSION);
            $newPath = $prefix.Str::uuid().($ext ? '.'.$ext : '');
            if ($disk->copy($sourcePath, $newPath)) {
                $copiedFiles[] = $newPath;

                return $newPath;
            }

            return null;
        };

        try {
            $duplicate = DB::transaction(function () use (
                $invitation,
                $data,
                $slug,
                $copyMedia,
                $copyGallery,
                $copyLoveStory,
                $copyBankAccounts,
                $copyPublicFile
            ) {
                $photoSettings = is_array($invitation->photo_settings) ? $invitation->photo_settings : [];

                if ($copyMedia) {
                    foreach ([
                        'moment_bg_path' => 'invitations/moment_bg_',
                        'cover_video_path' => 'invitations/cover_video_',
                        'venue_illustration_path' => 'invitations/venue_illustration_',
                        'floral_ornament_path' => 'invitations/floral_ornament_',
                        'share_thumbnail_path' => 'invitations/share_thumbnail_',
                    ] as $settingKey => $prefix) {
                        if (! empty($photoSettings[$settingKey])) {
                            $copiedFile = $copyPublicFile($photoSettings[$settingKey], $prefix);
                            if ($copiedFile) {
                                $photoSettings[$settingKey] = $copiedFile;
                            } else {
                                unset($photoSettings[$settingKey]);
                            }
                        }
                    }
                } else {
                    unset(
                        $photoSettings['moment_bg_path'],
                        $photoSettings['cover_video_path'],
                        $photoSettings['venue_illustration_path'],
                        $photoSettings['floral_ornament_path'],
                        $photoSettings['share_thumbnail_path']
                    );
                }

                $groomNameChanged = isset($data['groom_name']) && $data['groom_name'] !== $invitation->groom_name;
                $brideNameChanged = isset($data['bride_name']) && $data['bride_name'] !== $invitation->bride_name;

                $groomNickname = array_key_exists('groom_nickname', $data)
                    ? $data['groom_nickname']
                    : ($groomNameChanged ? null : $invitation->groom_nickname);
                $brideNickname = array_key_exists('bride_nickname', $data)
                    ? $data['bride_nickname']
                    : ($brideNameChanged ? null : $invitation->bride_nickname);

                $copy = $invitation->replicate([
                    'slug',
                    'views_count',
                    'order_id',
                    'expires_at',
                ]);

                $copy->user_id = $data['user_id'] ?? $invitation->user_id;
                $copy->slug = $slug;
                $copy->groom_name = ! empty($data['groom_name']) ? $data['groom_name'] : $invitation->groom_name;
                $copy->groom_nickname = $groomNickname;
                $copy->bride_name = ! empty($data['bride_name']) ? $data['bride_name'] : $invitation->bride_name;
                $copy->bride_nickname = $brideNickname;
                $copy->is_published = array_key_exists('is_published', $data) ? (bool) $data['is_published'] : false;
                $copy->views_count = 0;
                $copy->order_id = null;
                $copy->expires_at = null;
                $copy->photo_settings = $photoSettings ?: null;

                if ($copyMedia) {
                    $copy->cover_photo_path = $copyPublicFile($invitation->cover_photo_path, 'invitations/cover_');
                    $copy->hero_photo_path = $copyPublicFile($invitation->hero_photo_path, 'invitations/hero_');
                    $copy->bride_photo_path = $copyPublicFile($invitation->bride_photo_path, 'invitations/bride_');
                    $copy->groom_photo_path = $copyPublicFile($invitation->groom_photo_path, 'invitations/groom_');
                    $copy->music_path = $copyPublicFile($invitation->music_path, 'music/');
                } else {
                    $copy->cover_photo_path = null;
                    $copy->hero_photo_path = null;
                    $copy->bride_photo_path = null;
                    $copy->groom_photo_path = null;
                    $copy->music_path = null;
                }

                $copy->save();

                if ($copyLoveStory) {
                    foreach ($invitation->loveStoryItems as $item) {
                        $copy->loveStoryItems()->create([
                            'item_date' => $item->item_date,
                            'title' => $item->title,
                            'story' => $item->story,
                            'order_index' => $item->order_index,
                        ]);
                    }
                }

                if ($copyBankAccounts) {
                    foreach ($invitation->bankAccounts as $account) {
                        $copy->bankAccounts()->create([
                            'type' => $account->type,
                            'bank_name' => $account->bank_name,
                            'account_number' => $account->account_number,
                            'account_holder' => $account->account_holder,
                            'order_index' => $account->order_index,
                        ]);
                    }
                }

                if ($copyGallery) {
                    foreach ($invitation->galleryPhotos as $photo) {
                        $newPhotoPath = $copyPublicFile($photo->photo_path, 'gallery/');
                        if ($newPhotoPath) {
                            $copy->galleryPhotos()->create([
                                'photo_path' => $newPhotoPath,
                                'caption' => $photo->caption,
                                'order_index' => $photo->order_index,
                            ]);
                        }
                    }
                }

                return $copy;
            });
        } catch (\Throwable $e) {
            foreach ($copiedFiles as $path) {
                $disk->delete($path);
            }
            throw $e;
        }

        $duplicate->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return (new InvitationResource($duplicate))
            ->response()
            ->setStatusCode(201);
    }

    private function generateUniqueCopySlug(string $baseSlug): string
    {
        $prefix = Str::limit($baseSlug, 85, '');
        $candidate = $prefix.'-copy';
        $counter = 2;

        while (Invitation::where('slug', $candidate)->exists()) {
            $candidate = $prefix.'-copy-'.$counter;
            $counter++;
        }

        return $candidate;
    }

    public function uploadCoverPhoto(Request $request, Invitation $invitation)
    {
        return $this->uploadSlotPhoto($request, $invitation, 'cover');
    }

    /**
     * Resolve media slot mapping for column-based vs photo_settings-based slots.
     */
    private function resolveMediaSlot(string $slot): array
    {
        $slotMap = [
            'cover' => 'cover_photo_path',
            'hero' => 'hero_photo_path',
            'bride' => 'bride_photo_path',
            'groom' => 'groom_photo_path',
        ];
        $settingsImageSlots = [
            'moment_bg' => 'moment_bg_path',
            'venue_illustration' => 'venue_illustration_path',
            'floral_ornament' => 'floral_ornament_path',
            'share_thumbnail' => 'share_thumbnail_path',
        ];

        return [
            'column' => $slotMap[$slot] ?? null,
            'settingKey' => $settingsImageSlots[$slot] ?? null,
            'isCoverVideo' => $slot === 'cover_video',
        ];
    }

    public function uploadSlotPhoto(Request $request, Invitation $invitation, string $slot)
    {
        $this->authorize('update', $invitation);

        ['column' => $column, 'settingKey' => $settingPathKey, 'isCoverVideo' => $isCoverVideo] = $this->resolveMediaSlot($slot);

        abort_unless($column || $settingPathKey || $isCoverVideo, 422, 'Slot media tidak valid.');

        $photoSettings = is_array($invitation->photo_settings) ? $invitation->photo_settings : [];

        if ($isCoverVideo) {
            $fileInputKey = $request->hasFile('video') ? 'video' : ($request->hasFile('photo') ? 'photo' : 'file');
            $request->validate([
                $fileInputKey => ['required', 'file', 'mimetypes:video/mp4,video/webm,video/quicktime', 'mimes:mp4,webm,mov', 'max:30720'],
            ]);

            if (! empty($photoSettings['cover_video_path'])) {
                Storage::disk('public')->delete($photoSettings['cover_video_path']);
            }

            $file = $request->file($fileInputKey);
            $ext = strtolower($file->getClientOriginalExtension() ?: 'mp4');
            $path = 'invitations/cover_video_'.Str::uuid().'.'.$ext;
            Storage::disk('public')->putFileAs('', $file, $path);

            $photoSettings['cover_video_path'] = $path;
            $invitation->update(['photo_settings' => $photoSettings]);
            $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

            return new InvitationResource($invitation);
        }

        $fileInputKey = $request->hasFile('photo') ? 'photo' : 'cover_photo';
        $request->validate([
            $fileInputKey => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:6144'],
        ]);

        if ($settingPathKey) {
            if (! empty($photoSettings[$settingPathKey])) {
                Storage::disk('public')->delete($photoSettings[$settingPathKey]);
            }
        } else {
            if ($invitation->{$column}) {
                Storage::disk('public')->delete($invitation->{$column});
            }
            // If uploading a photo for 'cover', replace any previous cover_video so photo takes effect
            if ($slot === 'cover' && ! empty($photoSettings['cover_video_path'])) {
                Storage::disk('public')->delete($photoSettings['cover_video_path']);
                unset($photoSettings['cover_video_path']);
                $invitation->photo_settings = $photoSettings;
            }
        }

        $file = $request->file($fileInputKey);
        if ($slot === 'share_thumbnail') {
            $path = 'invitations/share_thumbnail_'.Str::uuid().'.jpg';
            try {
                $manager = ImageManager::gd();
                $encoded = $manager->read($file->getRealPath())->scaleDown(width: 1200)->toJpeg(quality: 85);
                Storage::disk('public')->put($path, (string) $encoded);
            } catch (\Throwable) {
                $path = 'invitations/'.$slot.'_'.Str::uuid().'.'.$file->getClientOriginalExtension();
                Storage::disk('public')->putFileAs('', $file, $path);
            }
        } else {
            $path = 'invitations/'.$slot.'_'.Str::uuid().'.'.$file->getClientOriginalExtension();

            try {
                $manager = ImageManager::gd();
                $encoded = $manager->read($file->getRealPath())->scaleDown(width: 1600)->encode();
                Storage::disk('public')->put($path, (string) $encoded);
            } catch (\Throwable) {
                Storage::disk('public')->putFileAs('', $file, $path);
            }
        }

        if ($settingPathKey) {
            $photoSettings[$settingPathKey] = $path;
            $invitation->update(['photo_settings' => $photoSettings]);
        } else {
            $invitation->update([$column => $path]);
        }
        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return new InvitationResource($invitation);
    }

    public function deleteSlotPhoto(Request $request, Invitation $invitation, string $slot)
    {
        $this->authorize('update', $invitation);

        ['column' => $column, 'settingKey' => $settingPathKey, 'isCoverVideo' => $isCoverVideo] = $this->resolveMediaSlot($slot);

        abort_unless($column || $settingPathKey || $isCoverVideo, 422, 'Slot media tidak valid.');

        if ($isCoverVideo) {
            $photoSettings = is_array($invitation->photo_settings) ? $invitation->photo_settings : [];
            if (! empty($photoSettings['cover_video_path'])) {
                Storage::disk('public')->delete($photoSettings['cover_video_path']);
                unset($photoSettings['cover_video_path']);
                $invitation->update(['photo_settings' => $photoSettings]);
            }
        } elseif ($settingPathKey) {
            $photoSettings = is_array($invitation->photo_settings) ? $invitation->photo_settings : [];
            if (! empty($photoSettings[$settingPathKey])) {
                Storage::disk('public')->delete($photoSettings[$settingPathKey]);
                unset($photoSettings[$settingPathKey]);
                $invitation->update(['photo_settings' => $photoSettings]);
            }
        } else {
            if ($invitation->{$column}) {
                Storage::disk('public')->delete($invitation->{$column});
                $invitation->update([$column => null]);
            }
        }

        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return new InvitationResource($invitation);
    }

    public function uploadMusic(Request $request, Invitation $invitation)
    {
        $this->authorize('update', $invitation);

        $request->validate([
            'music' => ['required', 'mimes:mp3,wav,ogg', 'max:10240'],
        ]);

        if ($invitation->music_path) {
            Storage::disk('public')->delete($invitation->music_path);
        }

        $file = $request->file('music');
        $path = 'music/'.Str::uuid().'.'.$file->getClientOriginalExtension();
        Storage::disk('public')->putFileAs('', $file, $path);

        $invitation->update(['music_path' => $path]);
        $invitation->load(['loveStoryItems', 'galleryPhotos', 'bankAccounts', 'user', 'template']);

        return new InvitationResource($invitation);
    }

    private function validateData(Request $request, ?Invitation $invitation = null): array
    {
        $req = $invitation ? 'sometimes' : 'required';

        return $request->validate([
            'slug' => [
                $req, 'string', 'min:3', 'max:100',
                'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/',
                $invitation
                    ? 'unique:invitations,slug,'.$invitation->id
                    : 'unique:invitations,slug',
            ],
            'template_id' => ['nullable', 'exists:templates,id'],
            'groom_name' => [$req, 'string', 'max:150'],
            'groom_nickname' => ['nullable', 'string', 'max:50'],
            'groom_parents' => ['nullable', 'string'],

            'bride_name' => [$req, 'string', 'max:150'],
            'bride_nickname' => ['nullable', 'string', 'max:50'],
            'bride_parents' => ['nullable', 'string'],

            'opening_text' => ['nullable', 'string'],
            'custom_texts' => ['nullable', 'array'],
            'photo_settings' => ['nullable', 'array'],

            'akad_date' => [$req, 'date'],
            'akad_time' => [$req, 'date_format:H:i'],
            'akad_location' => [$req, 'string', 'max:255'],
            'akad_address' => ['nullable', 'string'],
            'akad_map_url' => ['nullable', 'string', 'max:2048'],

            'resepsi_date' => ['nullable', 'date'],
            'resepsi_time' => ['nullable', 'date_format:H:i'],
            'resepsi_location' => ['nullable', 'string', 'max:255'],
            'resepsi_address' => ['nullable', 'string'],
            'resepsi_map_url' => ['nullable', 'string', 'max:2048'],

            'is_published' => ['sometimes', 'boolean'],
        ]);
    }
}
