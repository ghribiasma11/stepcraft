<template>
  <div class="page-shell page-shell--narrow">
    <RouterLink :to="`/guides/${guideId}`" class="back-link">Back to guide</RouterLink>

    <section class="hero-panel">
      <div class="page-intro">
        <span class="hero-kicker">Embed script</span>
        <h1 class="guide-hero-title">Drop this snippet into your target page.</h1>
        <p class="hero-copy">
          Copy the script below and place it before the closing body tag of the site you want to guide.
        </p>
      </div>
    </section>

    <section v-if="guide" class="content-panel">
      <p class="section-subtitle">
        The snippet includes the unique token and the widget endpoint for this guide.
      </p>

      <div class="code-box">
        <pre>{{ embedCode }}</pre>
        <button @click="copy" class="button-primary copy-btn">
          {{ copied ? 'Copied' : 'Copy code' }}
        </button>
      </div>

      <div class="stat-grid" style="margin-top: 18px;">
        <div class="stat-card">
          <strong>{{ guide.token }}</strong>
          <span>Unique token</span>
        </div>
        <div class="stat-card">
          <strong>{{ guide.steps?.length ?? 0 }}</strong>
          <span>Published steps</span>
        </div>
        <div class="stat-card">
          <strong>Ready</strong>
          <span>Embed status</span>
        </div>
      </div>
    </section>

    <section v-else class="content-panel loading-state">Loading embed details...</section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useGuidesStore } from '../stores/guides'
import { API_BASE_URL } from '../config'

const route = useRoute()
const guidesStore = useGuidesStore()
const guideId = computed(() => route.params.id)
const guide = computed(() => guidesStore.currentGuide)
const copied = ref(false)

onMounted(() => guidesStore.fetchGuide(guideId.value))

const embedCode = computed(() => {
  if (!guide.value) return ''
  return `<script>
  window.StepCraftToken = "${guide.value.token}";
  window.StepCraftAPI   = "${API_BASE_URL}";
<\/script>
<script src="${API_BASE_URL}/js/widget.js"><\/script>`
})

function copy() {
  navigator.clipboard.writeText(embedCode.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>
