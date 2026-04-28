import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PaymentStatusView from '../views/PaymentStatusView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/payment-success',
      name: 'paymentSuccess',
      component: PaymentStatusView,
      meta: { paymentStatus: 'success' },
    },
    {
      path: '/payment-failed',
      name: 'paymentFailed',
      component: PaymentStatusView,
      meta: { paymentStatus: 'failed' },
    },
  ],
})

export default router
