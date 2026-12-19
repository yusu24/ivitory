<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Invitation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SpaController extends Controller
{
    private const RESERVED_SLUGS = [
        'login',
        'register',
        'dashboard',
        'admin',
        'preview-template',
    ];

    public function index(Request $request, ?string $any = null)
    {
        $spaPath = public_path('spa.html');
        $html = file_exists($spaPath)
            ? file_get_contents($spaPath)
            : view('welcome')->render();

        $slug = trim((string) $any, '/');
        if (
            $slug !== ''
            && ! str_contains($slug, '/')
            && ! in_array(strtolower($slug), self::RESERVED_SLUGS, true)
        ) {
            $invitation = Invitation::with('galleryPhotos')
                ->where('slug', $slug)
                ->first();

            if ($invitation && $invitation->isLive()) {
                $html = $this->injectInvitationMeta($html, $request, $invitation);
            }
        }

        return response($html, 200)
            ->header('Content-Type', 'text/html; charset=UTF-8');
    }

    private function injectInvitationMeta(string $html, Request $request, Invitation $invitation): string
    {
        $bride = trim((string) ($invitation->bride_nickname ?: $invitation->bride_name));
        $groom = trim((string) ($invitation->groom_nickname ?: $invitation->groom_name));
        $couple = trim($bride . ' & ' . $groom, ' &');
        if ($couple === '') {
            $couple = 'Undangan Digital';
        }

        $heroSubtitle = strtolower(trim((string) data_get($invitation->custom_texts, 'hero_subtitle', '')));
        $eventTitle = strtolower(trim((string) data_get($invitation->custom_texts, 'event_title', '')));
        $isWalimatul = str_contains($heroSubtitle, 'walimatul') || str_contains($eventTitle, 'walimatul');

        $title = $isWalimatul
            ? "Undangan Walimatul 'Ursy — {$couple}"
            : "Undangan Pernikahan — {$couple}";

        $guestName = trim((string) (
            $request->query('to')
            ?? $request->query('kepada')
            ?? $request->query('guest')
            ?? ''
        ));

        $descParts = [];
        if ($guestName !== '') {
            $descParts[] = "Kepada Yth. {$guestName}";
        }

        $eventDate = $invitation->resepsi_date ?: $invitation->akad_date;
        $eventLoc = trim((string) ($invitation->resepsi_location ?: $invitation->akad_location));
        if ($eventDate) {
            $descParts[] = $eventDate->locale('id')->translatedFormat('l, d F Y');
        }
        if ($eventLoc !== '') {
            $descParts[] = $eventLoc;
        }

        if ($descParts === []) {
            $opening = preg_replace('/\s+/', ' ', trim((string) $invitation->opening_text));
            $descParts[] = $opening !== ''
                ? Str::limit($opening, 150)
                : "Tanpa mengurangi rasa hormat, kami mengundang Anda untuk menghadiri acara {$couple}.";
        } elseif ($guestName !== '' && count($descParts) === 1) {
            $descParts[] = "Kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara {$couple}.";
        }

        $description = implode(' • ', $descParts);
        $pageUrl = $request->fullUrl();

        $imagePath = $this->resolveShareImagePath($invitation);
        $metaLines = [
            '<meta name="description" content="' . e($description) . '" />',
            '<meta property="og:type" content="website" />',
            '<meta property="og:site_name" content="' . e($couple) . '" />',
            '<meta property="og:title" content="' . e($title) . '" />',
            '<meta property="og:description" content="' . e($description) . '" />',
            '<meta property="og:url" content="' . e($pageUrl) . '" />',
            '<meta name="twitter:card" content="summary_large_image" />',
            '<meta name="twitter:title" content="' . e($title) . '" />',
            '<meta name="twitter:description" content="' . e($description) . '" />',
        ];

        if ($imagePath !== null) {
            $imageUrl = $request->getSchemeAndHttpHost() . '/storage/' . ltrim($imagePath, '/');
            $metaLines[] = '<meta property="og:image" content="' . e($imageUrl) . '" />';
            if ($request->isSecure() || str_starts_with($imageUrl, 'https://')) {
                $metaLines[] = '<meta property="og:image:secure_url" content="' . e($imageUrl) . '" />';
            }
            $metaLines[] = '<meta name="twitter:image" content="' . e($imageUrl) . '" />';

            $disk = Storage::disk('public');
            $fullPath = $disk->path($imagePath);
            if (is_file($fullPath)) {
                $imgInfo = @getimagesize($fullPath);
                if (is_array($imgInfo)) {
                    if (! empty($imgInfo['mime'])) {
                        $metaLines[] = '<meta property="og:image:type" content="' . e($imgInfo['mime']) . '" />';
                    }
                    if (! empty($imgInfo[0]) && ! empty($imgInfo[1])) {
                        $metaLines[] = '<meta property="og:image:width" content="' . (int) $imgInfo[0] . '" />';
                        $metaLines[] = '<meta property="og:image:height" content="' . (int) $imgInfo[1] . '" />';
                    }
                }
            }
        }

        $metaBlock = implode("\n    ", $metaLines);
        $titleTag = '<title>' . e($title) . '</title>';

        if (preg_match('/<title>.*?<\/title>/is', $html)) {
            $replacement = $titleTag . "\n    " . $metaBlock;
            return preg_replace_callback(
                '/<title>.*?<\/title>/is',
                fn () => $replacement,
                $html,
                1
            ) ?? $html;
        }

        return str_replace('</head>', "    {$titleTag}\n    {$metaBlock}\n  </head>", $html);
    }

    private function resolveShareImagePath(Invitation $invitation): ?string
    {
        $disk = Storage::disk('public');
        $candidates = [
            data_get($invitation->photo_settings, 'share_thumbnail_path'),
            $invitation->cover_photo_path,
            $invitation->hero_photo_path,
            $invitation->bride_photo_path,
            $invitation->groom_photo_path,
            $invitation->galleryPhotos->first()?->photo_path,
        ];

        foreach ($candidates as $path) {
            if (is_string($path) && trim($path) !== '' && $disk->exists($path)) {
                return $path;
            }
        }

        return null;
    }
}
