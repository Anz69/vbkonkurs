<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

onMounted(() => {
  const status = route.meta.paymentStatus
  if (status) {
    localStorage.setItem('vb_payment_return', status)
  }
  router.replace('/')
})
</script>

<template>
  <div></div>
</template>
