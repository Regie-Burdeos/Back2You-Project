<?php

namespace App\Http\Controllers;

use App\Services\StoryService;
use Illuminate\Http\Request;

class StoryController extends Controller
{
    public function data(Request $request, StoryService $story)
    {
        $validated = $request->validate([
            'days' => 'sometimes|integer|min:7|max:365',
        ]);

        return response()->json($story->build((int) ($validated['days'] ?? 60)));
    }
}