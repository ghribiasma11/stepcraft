import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useAuthStore = defineStore('auth', () => {
  const user  = ref(null)
  const token = ref(localStorage.getItem('token') || null)

  async function register(name, email, password, password_confirmation) {
    const { data } = await api.post('/register', {
      name, email, password, password_confirmation,
    })
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('token', data.token)
  }

  async function login(email, password) {
    const { data } = await api.post('/login', { email, password })
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('token', data.token)
  }

  async function logout() {
    await api.post('/logout')
    token.value = null
    user.value  = null
    localStorage.removeItem('token')
  }

  async function fetchMe() {
    const { data } = await api.get('/me')
    user.value = data
  }

  const isAuthenticated = () => !!token.value

  return { user, token, register, login, logout, fetchMe, isAuthenticated }
})