import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { guest: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/RegisterView.vue'),
    meta: { guest: true },
  },
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/guides/create',
    name: 'guide-create',
    component: () => import('../views/GuideCreateView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/guides/:id',
    name: 'guide-detail',
    component: () => import('../views/GuideDetailView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/guides/:id/embed',
    name: 'guide-embed',
    component: () => import('../views/EmbedView.vue'),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guard : redirige si non connecté
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) return next('/login')
  if (to.meta.guest && token) return next('/')
  next()
})

export default router