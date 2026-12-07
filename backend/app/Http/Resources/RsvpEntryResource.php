<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RsvpEntryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'guest_name' => $this->guest_name,
            'attendance' => $this->attendance,
            'guest_count' => $this->guest_count,
            'message' => $this->message,
            'source' => $this->source ?? 'web',
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
