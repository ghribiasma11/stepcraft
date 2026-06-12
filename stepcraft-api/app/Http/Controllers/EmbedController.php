<?php

namespace App\Http\Controllers;

use App\Models\Guide;
use Illuminate\Http\JsonResponse;

class EmbedController extends Controller
{
    public function show(string $token): JsonResponse
    {
        $guide = Guide::where('token', $token)
            ->with(['steps' => fn ($query) => $query->orderBy('order')])
            ->firstOrFail();

        return response()->json([
            'id' => $guide->id,
            'name' => $guide->name,
            'site_url' => $guide->site_url,
            'steps' => $guide->steps->map(fn ($step) => [
                'id' => $step->id,
                'order' => $step->order,
                'selector' => $step->selector,
                'content' => $step->content,
            ]),
        ]);
    }
}
