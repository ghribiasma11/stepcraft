<?php

namespace App\Http\Controllers;

use App\Http\Requests\Guide\StoreGuideRequest;
use App\Http\Requests\Guide\UpdateGuideRequest;
use App\Models\Guide;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class GuideController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        return response()->json($request->user()->guides()->with('steps')->latest()->get());
    }

    public function store(StoreGuideRequest $request): JsonResponse
    {
        $guide = $request->user()->guides()->create($request->validated());

        return response()->json($guide, 201);
    }

    public function show(Guide $guide): JsonResponse
    {
        $this->authorize('view', $guide);

        return response()->json($guide->load('steps'));
    }

    public function update(UpdateGuideRequest $request, Guide $guide): JsonResponse
    {
        $this->authorize('update', $guide);

        $guide->update($request->validated());

        return response()->json($guide);
    }

    public function destroy(Guide $guide): Response
    {
        $this->authorize('delete', $guide);

        $guide->delete();

        return response()->noContent();
    }
}
