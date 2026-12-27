import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProblemsetView from '../views/ProblemsetView.vue'
const Placeholder = () => import('../views/PlaceholderView.vue')
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/problemset', name: 'problemset', component: ProblemsetView },
  { path: '/contests', name: 'Contests', component: () => import('../views/ContestsView.vue') },
  { path: '/contests/create', name: 'Create Contest', component: () => import('../views/CreateContestView.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/AuthView.vue'), props: { mode: 'login' } },
  { path: '/register', name: 'Register', component: () => import('../views/AuthView.vue'), props: { mode: 'register' } },
  { path: '/account', name: 'Account', component: () => import('../views/AccountView.vue') },
  { path: '/problem/:id', name: 'Problem', component: Placeholder },
  { path: '/contest/:id', name: 'Contest Details', component: Placeholder },
  { path: '/rating', name: 'Rating', component: Placeholder },
  { path: '/blog', name: 'Blog', component: Placeholder },
  { path: '/blog/:id', name: 'Blog Post', component: Placeholder },
  { path: '/:pathMatch(.*)*', name: 'Not Found', component: Placeholder }
]
export default createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
