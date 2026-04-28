import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const LS_KEY = 'vb_game_state'

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function saveState(state) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state))
  } catch {}
}

export const useGameStore = defineStore('game', () => {
  const saved = loadState()

  // Steps: roulette | smallWin | bigWin | operatorConnect | chat | payment | cardForm
  const currentStep     = ref(saved?.currentStep     ?? 'roulette')
  const spinsLeft       = ref(saved?.spinsLeft       ?? 3)
  const userName        = ref(saved?.userName        ?? '')
  const paymentAttempt  = ref(saved?.paymentAttempt  ?? 0)
  const prizes          = ref(saved?.prizes          ?? [])

  const smallWinPrizes = [
    { title: 'ALIEXPRESS СКИДКА - 10%', label: 'Aliexpress\nСкидка - 10%', code: 'AERU58',   img: '/assets/images/9.df0803bbea7fa39c5374.jpg' },
    { title: 'МВИДЕО СЕРТИФИКАТ 4000 ₽',  label: 'МВИДЕО\nСертификат 4000₽',  code: 'МВИДЕО4000', img: '/assets/images/2.jpg' },
  ]

  // Auto-save on any change
  function persist() {
    saveState({
      currentStep:    currentStep.value,
      spinsLeft:      spinsLeft.value,
      userName:       userName.value,
      paymentAttempt: paymentAttempt.value,
      prizes:         prizes.value,
    })
  }

  watch([currentStep, spinsLeft, userName, paymentAttempt, prizes], persist, { deep: true })

  function goTo(step) {
    currentStep.value = step
  }

  function decrementSpin() {
    spinsLeft.value--
  }

  function addPrize(prize) {
    prizes.value.push(prize)
  }

  function setUserName(name) {
    userName.value = name
  }

  function incrementPaymentAttempt() {
    paymentAttempt.value++
  }

  function reset() {
    currentStep.value    = 'roulette'
    spinsLeft.value      = 3
    userName.value       = ''
    paymentAttempt.value = 0
    prizes.value         = []
    localStorage.removeItem(LS_KEY)
  }

  return {
    currentStep,
    spinsLeft,
    userName,
    paymentAttempt,
    prizes,
    smallWinPrizes,
    goTo,
    decrementSpin,
    addPrize,
    setUserName,
    incrementPaymentAttempt,
    reset,
  }
})
