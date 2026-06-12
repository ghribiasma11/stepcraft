<template>
  <section class="card-item form-grid">
    <div class="field-stack">
      <label class="muted-label" for="selector">CSS selector</label>
      <input
        id="selector"
        v-model="selector"
        type="text"
        placeholder="Example: #primary-button"
      />
    </div>

    <div class="field-stack">
      <label class="muted-label" for="content">Tooltip content</label>
      <textarea
        id="content"
        v-model="content"
        placeholder="Write the helper text for this step..."
        rows="4"
      ></textarea>
    </div>

    <div class="form-footer">
      <div class="field-stack" style="max-width: 140px;">
        <label class="muted-label" for="order">Order</label>
        <input id="order" v-model.number="order" type="number" min="1" />
      </div>

      <div class="inline-actions">
        <button class="button-primary" @click="handleAdd" :disabled="loading">
          {{ loading ? 'Adding...' : 'Add step' }}
        </button>
      </div>
    </div>

    <p v-if="error" class="error-banner">{{ error }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useGuidesStore } from '../stores/guides'

const props = defineProps({ guideId: { type: [String, Number], required: true } })
const emit = defineEmits(['added'])

const guidesStore = useGuidesStore()
const selector = ref('')
const content = ref('')
const order = ref(1)
const error = ref('')
const loading = ref(false)

async function handleAdd() {
  if (!selector.value || !content.value) {
    error.value = 'Selector and content are required'
    return
  }

  try {
    loading.value = true
    error.value = ''
    await guidesStore.addStep(props.guideId, {
      selector: selector.value,
      content: content.value,
      order: order.value,
    })
    selector.value = ''
    content.value = ''
    order.value = order.value + 1
    emit('added')
  } catch (e) {
    error.value = e.response?.data?.message || 'Add step failed'
  } finally {
    loading.value = false
  }
}
</script>
