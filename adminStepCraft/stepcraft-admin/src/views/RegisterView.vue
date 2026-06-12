<template>
  <div class="auth-shell">
    <div class="auth-grid">
      <section class="auth-panel">
        <div class="auth-panel-top">
          <div class="auth-eyebrow">StepCraft platform</div>
          <h1 class="auth-title">Create a refined guide workspace in minutes.</h1>
          <p class="auth-copy">
            Give every product walkthrough a premium feel with clean visuals,
            guided steps, and a setup flow that looks built for a real SaaS.
          </p>

          <div class="auth-bullets">
            <div class="auth-bullet">Branded onboarding pages with a modern aesthetic.</div>
            <div class="auth-bullet">A dashboard made for quick guide iteration.</div>
            <div class="auth-bullet">A clearer editing flow for your team.</div>
          </div>
        </div>

        <div class="auth-panel-bottom">
          <div class="guide-meta">
            <span class="badge">Fast registration</span>
            <span class="badge">Guide builder</span>
            <span class="badge">Analytics ready</span>
          </div>
        </div>
      </section>

      <section class="auth-card">
        <div class="page-intro">
          <span class="hero-kicker">Start now</span>
          <h2>Create account</h2>
          <p class="small-note">Set up your workspace and start publishing guides.</p>
        </div>

        <p v-if="error" class="error-banner">{{ error }}</p>

        <div class="auth-form">
          <div class="field-stack">
            <label class="muted-label" for="name">Name</label>
            <input id="name" v-model="name" type="text" placeholder="Your name" />
          </div>

          <div class="field-stack">
            <label class="muted-label" for="email">Email</label>
            <input id="email" v-model="email" type="email" placeholder="you@company.com" />
          </div>

          <div class="field-stack">
            <label class="muted-label" for="password">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Create a password"
            />
          </div>

          <div class="field-stack">
            <label class="muted-label" for="password_confirmation">Confirm password</label>
            <input
              id="password_confirmation"
              v-model="password_confirmation"
              type="password"
              placeholder="Repeat password"
            />
          </div>
        </div>

        <div class="auth-actions">
          <button class="button-primary" @click="handleRegister" :disabled="loading">
            {{ loading ? 'Creating account...' : 'Create account' }}
          </button>
          <p class="small-note">
            Already have an account?
            <RouterLink to="/login">Sign in here</RouterLink>
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')
const error = ref('')
const loading = ref(false)

async function handleRegister() {
  try {
    loading.value = true
    error.value = ''
    await authStore.register(
      name.value,
      email.value,
      password.value,
      password_confirmation.value,
    )
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>
