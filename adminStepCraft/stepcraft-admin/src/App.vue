<template>
  <div class="app-shell">
    <div class="app-orb app-orb--one"></div>
    <div class="app-orb app-orb--two"></div>

    <header v-if="authStore.isAuthenticated()" class="topbar">
      <RouterLink to="/" class="brand">
        <span class="brand-mark">S</span>
        <span class="brand-copy">
          <strong>StepCraft</strong>
          <span>Premium guide builder</span>
        </span>
      </RouterLink>

      <nav class="topbar-nav">
        <RouterLink to="/" class="nav-link">Dashboard</RouterLink>
        <RouterLink to="/guides/create" class="nav-link nav-link--accent">
          New guide
        </RouterLink>
        <button class="nav-button" @click="handleLogout">Logout</button>
      </nav>
    </header>

    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>
