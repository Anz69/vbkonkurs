// lorealkino.css is loaded via <link> in index.html (public/lorealkino.css)

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { initPaymentConfig } from './config/payment.js'

// Load runtime config before mounting the app
initPaymentConfig().then(() => {
  const app = createApp(App)
  app.use(createPinia())
  app.use(router)
  app.mount('#app')
}).catch(err => {
  console.error('Failed to load config:', err)
  // Mount anyway with defaults so the page isn't blank
  const app = createApp(App)
  app.use(createPinia())
  app.use(router)
  app.mount('#app')
})
