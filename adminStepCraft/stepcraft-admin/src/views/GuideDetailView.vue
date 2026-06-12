<template>
  <div class="page-shell page-shell--narrow">
    <RouterLink to="/" class="back-link">Back to dashboard</RouterLink>

    <section v-if="guide" class="hero-panel">
      <div class="guide-hero">
        <div class="guide-hero-head">
          <div>
            <span class="hero-kicker">Guide editor</span>
            <h1 class="guide-hero-title">{{ guide.name }}</h1>
            <p class="hero-copy">
              Edit step order, refine copy, and keep this walkthrough ready for production.
            </p>
          </div>

          <div class="hero-actions">
            <RouterLink :to="`/guides/${guide.id}/embed`" class="button-primary">
              View embed
            </RouterLink>
            <RouterLink to="/guides/create" class="button-secondary">New guide</RouterLink>
          </div>
        </div>

        <div class="guide-meta">
          <span class="badge">{{ guide.steps?.length ?? 0 }} steps</span>
          <span class="badge">{{ guide.site_url || 'No target URL' }}</span>
          <span class="badge">Token ready</span>
        </div>
      </div>
    </section>

    <section v-if="guide" class="guide-grid">
      <div class="content-panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">Steps</h2>
            <p class="section-subtitle">Each step is displayed as a clean card for faster editing.</p>
          </div>
        </div>

        <div v-if="guide?.steps?.length === 0" class="empty-state">
          No step yet. Add the first one using the form on the right.
        </div>

        <div v-else class="card-list">
          <article v-for="step in guide?.steps" :key="step.id" class="card-item step-card">
            <span class="step-pill">{{ step.order }}</span>
            <div class="step-copy">
              <span class="code-slab">{{ step.selector }}</span>
              <p class="guide-card-copy">{{ step.content }}</p>
            </div>
            <button @click="handleDeleteStep(step.id)" class="button-danger">Delete</button>
          </article>
        </div>
      </div>

      <div class="content-panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">Add a step</h2>
            <p class="section-subtitle">Keep the selector, copy, and order well structured.</p>
          </div>
        </div>

        <StepForm :guide-id="guideId" @added="refreshGuide" />
      </div>
    </section>

    <section v-else class="content-panel loading-state">Loading guide...</section>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useGuidesStore } from '../stores/guides'
import StepForm from '../components/StepForm.vue'

const route = useRoute()
const guidesStore = useGuidesStore()
const guideId = computed(() => route.params.id)
const guide = computed(() => guidesStore.currentGuide)

onMounted(() => guidesStore.fetchGuide(guideId.value))

function refreshGuide() {
  guidesStore.fetchGuide(guideId.value)
}

async function handleDeleteStep(stepId) {
  if (confirm('Delete this step?')) {
    await guidesStore.deleteStep(guideId.value, stepId)
  }
}
</script>
