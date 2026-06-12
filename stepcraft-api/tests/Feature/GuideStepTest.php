<?php

namespace Tests\Feature;

use App\Models\Guide;
use App\Models\Step;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class GuideStepTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_step_cannot_be_updated_through_another_guide(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $guide = Guide::create([
            'user_id' => $user->id,
            'name' => 'Guide 1',
            'site_url' => 'https://example.com',
        ]);

        $otherGuide = Guide::create([
            'user_id' => $user->id,
            'name' => 'Guide 2',
            'site_url' => 'https://example.org',
        ]);

        $step = Step::create([
            'guide_id' => $otherGuide->id,
            'order' => 1,
            'selector' => '#first',
            'content' => 'Original content',
        ]);

        $response = $this->putJson("/api/v1/guides/{$guide->id}/steps/{$step->id}", [
            'content' => 'Updated content',
        ]);

        $response->assertNotFound();
        $this->assertSame('Original content', $step->fresh()->content);
    }
}
