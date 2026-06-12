<template>
  <div class="page-shell page-shell--narrow">
    <RouterLink to="/" class="back-link">← Back to dashboard</RouterLink>

    <section class="hero-panel">
      <div class="page-intro">
        <span class="hero-kicker">New guide</span>
        <h1 class="guide-hero-title">Create a guide with a polished first impression.</h1>
        <p class="hero-copy">
          Start with the guide name and target site, then move into step design on the next screen.
        </p>
      </div>

      <div class="guide-meta">
        <span class="badge">Fast setup</span>
        <span class="badge">Clear structure</span>
        <span class="badge">Premium flow</span>
      </div>
    </section>

    <section class="content-panel">
      <p v-if="error" class="error-banner">{{ error }}</p>

      <div class="form-grid">
        <div class="field-stack">
          <label class="muted-label" for="name">Guide name</label>
          <input
            id="name"
            v-model="name"
            type="text"
            placeholder="Example: Customer onboarding"
          />
        </div>

        <div class="field-stack">
          <label class="muted-label" for="site_url">Target website URL</label>
          <input
            id="site_url"
            v-model="site_url"
            type="url"
            placeholder="https://example.com"
          />
        </div>
      </div>

      <div class="form-footer">
        <p class="small-note">
          You can always refine the steps, selectors, and copy after creating the guide.
        </p>
        <button class="button-primary" @click="handleCreate" :disabled="loading">
          {{ loading ? 'Creating...' : 'Create guide' }}
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGuidesStore } from '../stores/guides'

const guidesStore = useGuidesStore()
const router = useRouter()

const name = ref('')
const site_url = ref('')
const error = ref('')
const loading = ref(false)

async function handleCreate() {
  if (!name.value) {
    error.value = 'Guide name is required'
    return
  }

  try {
    loading.value = true
    error.value = ''
    const guide = await guidesStore.createGuide(name.value, site_url.value)
    router.push(`/guides/${guide.id}`)
  } catch (e) {
    error.value = e.response?.data?.message || 'Creation failed'
  } finally {
    loading.value = false
  }
}
</script>
