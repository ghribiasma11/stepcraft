<template>
  <div class="auth-shell">
    <div class="auth-grid">
      <section class="auth-panel">
        <div class="auth-panel-top">
          <div class="auth-eyebrow">StepCraft platform</div>
          <h1 class="auth-title">A polished home for every onboarding flow.</h1>
          <p class="auth-copy">
            Build premium in-app guides, keep every step in sync, and launch a
            cleaner experience for your users.
          </p>

          <div class="auth-bullets">
            <div class="auth-bullet">Elegant step editor and script export.</div>
            <div class="auth-bullet">Fast dashboard for every guide in one view.</div>
            <div class="auth-bullet">Designed to feel sharp on desktop and mobile.</div>
          </div>
        </div>

        <div class="auth-panel-bottom">
          <div class="guide-meta">
            <span class="badge">Secure access</span>
            <span class="badge">Fast setup</span>
            <span class="badge">Premium UX</span>
          </div>
        </div>
      </section>

      <section class="auth-card">
        <div class="page-intro">
          <span class="hero-kicker">Welcome back</span>
          <h2>Sign in</h2>
          <p class="small-note">Use your account to manage guides and widgets.</p>
        </div>

        <p v-if="error" class="error-banner">{{ error }}</p>

        <div class="auth-form">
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
              placeholder="Enter your password"
            />
          </div>
        </div>

        <div class="auth-actions">
          <button class="button-primary" @click="handleLogin" :disabled="loading">
            {{ loading ? 'Signing in...' : 'Sign in' }}
          </button>
          <p class="small-note">
            No account yet?
            <RouterLink to="/register">Create one here</RouterLink>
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

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  try {
    loading.value = true
    error.value = ''
    await authStore.login(email.value, password.value)
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>
