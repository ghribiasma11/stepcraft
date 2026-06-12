<?php

namespace App\Http\Controllers;

use App\Http\Requests\Step\StoreStepRequest;
use App\Http\Requests\Step\UpdateStepRequest;
use App\Models\Guide;
use App\Models\Step;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

class StepController extends Controller
{
    public function store(StoreStepRequest $request, Guide $guide): JsonResponse
    {
        $this->authorize('update', $guide);

        $step = $guide->steps()->create($request->validated());

        return response()->json($step, 201);
    }

    public function update(UpdateStepRequest $request, Guide $guide, Step $step): JsonResponse
    {
        $this->authorize('update', $guide);
        abort_unless($step->guide_id === $guide->id, 404);

        $step->update($request->validated());

        return response()->json($step);
    }

    public function destroy(Guide $guide, Step $step): Response
    {
        $this->authorize('update', $guide);
        abort_unless($step->guide_id === $guide->id, 404);

        $step->delete();

        return response()->noContent();
    }
}
