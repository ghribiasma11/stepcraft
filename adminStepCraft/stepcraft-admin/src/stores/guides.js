import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useGuidesStore = defineStore('guides', () => {
  const guides      = ref([])
  const currentGuide = ref(null)

  async function fetchGuides() {
    const { data } = await api.get('/guides')
    guides.value = data
  }

  async function fetchGuide(id) {
    const { data } = await api.get(`/guides/${id}`)
    currentGuide.value = data
    return data
  }

  async function createGuide(name, site_url) {
    const { data } = await api.post('/guides', { name, site_url })
    guides.value.unshift(data)
    return data
  }

  async function deleteGuide(id) {
    await api.delete(`/guides/${id}`)
    guides.value = guides.value.filter((g) => g.id !== id)
  }

  async function addStep(guideId, step) {
    const { data } = await api.post(`/guides/${guideId}/steps`, step)
    if (currentGuide.value?.id === guideId) {
      currentGuide.value.steps.push(data)
    }
    return data
  }

  async function deleteStep(guideId, stepId) {
    await api.delete(`/guides/${guideId}/steps/${stepId}`)
    if (currentGuide.value?.id === guideId) {
      currentGuide.value.steps = currentGuide.value.steps.filter(
        (s) => s.id !== stepId
      )
    }
  }

  return {
    guides, currentGuide,
    fetchGuides, fetchGuide, createGuide, deleteGuide,
    addStep, deleteStep,
  }
})