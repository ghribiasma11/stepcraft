<template>
  <div class="page-shell">
    <section class="hero-panel">
      <div class="guide-hero">
        <div class="guide-hero-head">
          <div>
            <span class="hero-kicker">Workspace overview</span>
            <h1 class="hero-title">All your guides, organized with a premium feel.</h1>
            <p class="hero-copy">
              Keep every onboarding flow in one place, track step count at a glance,
              and jump straight into editing or exporting whenever you need.
            </p>
          </div>

          <div class="hero-actions">
            <RouterLink to="/guides/create" class="button-primary">New guide</RouterLink>
            <RouterLink to="/guides/create" class="button-secondary">Build a flow</RouterLink>
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <strong>{{ guides.length }}</strong>
            <span>Total guides</span>
          </div>
          <div class="stat-card">
            <strong>{{ totalSteps }}</strong>
            <span>Total steps</span>
          </div>
          <div class="stat-card">
            <strong>{{ guides.length > 0 ? 'Ready' : 'Empty' }}</strong>
            <span>Workspace status</span>
          </div>
        </div>
      </div>
    </section>

    <section class="content-panel">
      <div class="section-head">
        <div>
          <h2 class="section-title">Your guides</h2>
          <p class="section-subtitle">
            Open a guide, edit steps, or grab the embed script in one click.
          </p>
        </div>
        <RouterLink to="/guides/create" class="nav-link nav-link--accent">+ New guide</RouterLink>
      </div>

      <div v-if="loading" class="loading-state">Loading guides...</div>
      <div v-else-if="guides.length === 0" class="empty-state">
        No guide yet. Create your first onboarding flow to get started.
      </div>

      <div v-else class="guides-grid">
        <article v-for="guide in guides" :key="guide.id" class="guide-card card-item card-item--hover">
          <div class="guide-card-head">
            <div>
              <h3 class="guide-card-title">{{ guide.name }}</h3>
              <p class="guide-card-copy">{{ guide.site_url || 'No target URL yet' }}</p>
            </div>
            <span class="badge">{{ guide.steps?.length ?? 0 }} steps</span>
          </div>

          <div class="guide-card-meta">
            <span class="subtle">Guide ID #{{ guide.id }}</span>
            <span class="subtle">{{ guide.token ? 'Token ready' : 'Token pending' }}</span>
          </div>

          <div class="inline-actions">
            <RouterLink :to="`/guides/${guide.id}`" class="button-primary">Manage</RouterLink>
            <RouterLink :to="`/guides/${guide.id}/embed`" class="button-secondary">Script</RouterLink>
            <button @click="handleDelete(guide.id)" class="button-danger">Delete</button>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import { useGuidesStore } from '../stores/guides'

const guidesStore = useGuidesStore()
const guides = computed(() => guidesStore.guides)
const loading = ref(true)

const totalSteps = computed(() =>
  guides.value.reduce((count, guide) => count + (guide.steps?.length ?? 0), 0),
)

onMounted(async () => {
  await guidesStore.fetchGuides()
  loading.value = false
})

async function handleDelete(id) {
  if (confirm('Delete this guide?')) {
    await guidesStore.deleteGuide(id)
  }
}
</script>
