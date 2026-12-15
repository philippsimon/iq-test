import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

// Hash history so deep links work on GitHub Pages (ADR-0005).
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: () => import('./views/AboutView.vue') },
    { path: '/battery/:batteryId', name: 'battery', component: () => import('./views/BatteryView.vue'), props: true },
    {
      path: '/battery/:batteryId/results',
      name: 'results',
      component: () => import('./views/ResultsView.vue'),
      props: true,
    },
    {
      path: '/battery/:batteryId/:subtestId',
      name: 'subtest',
      component: () => import('./views/SubtestView.vue'),
      props: true,
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./views/NotFoundView.vue') },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
