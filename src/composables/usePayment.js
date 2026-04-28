import { ref, onUnmounted } from 'vue'
import { getPaymentSteps } from '../config/payment.js'

export function usePayment() {
  const returnedFromPayment = ref(false)
  let visibilityHandler = null
  let paymentWindow = null

  function openPayment(url) {
    paymentWindow = window.open(url, '_blank')

    visibilityHandler = () => {
      if (document.visibilityState === 'visible') {
        returnedFromPayment.value = true
        document.removeEventListener('visibilitychange', visibilityHandler)
      }
    }
    document.addEventListener('visibilitychange', visibilityHandler)
  }

  function getStepConfig(attempt) {
    const steps = getPaymentSteps()
    return steps[Math.min(attempt, steps.length - 1)]
  }

  function cleanup() {
    if (visibilityHandler) {
      document.removeEventListener('visibilitychange', visibilityHandler)
    }
  }

  onUnmounted(cleanup)

  return { returnedFromPayment, openPayment, getStepConfig, cleanup }
}
