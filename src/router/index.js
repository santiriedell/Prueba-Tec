import { createRouter, createWebHistory } from 'vue-router'
// Cambiamos 'views' por 'Views' con V mayúscula
import MonitorView from '../Views/MonitorView.vue' 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/monitor'
    },
    {
      path: '/monitor',
      name: 'monitor',
      component: MonitorView
    },
    {
      path: '/buscar',
      name: 'buscar',
      // Aquí también cambiamos 'views' por 'Views'
      component: () => import('../Views/SearchView.vue')
    }
  ],
})

export default router