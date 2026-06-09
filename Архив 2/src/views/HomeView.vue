<script setup>
import { ref, watch, nextTick } from 'vue'
import { useGameStore } from '../stores/game.js'
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import RouletteStep from '../components/charlie/RouletteStep.vue'
import SmallWinStep from '../components/charlie/SmallWinStep.vue'
import BigWinStep from '../components/charlie/BigWinStep.vue'
import OperatorConnectStep from '../components/charlie/OperatorConnectStep.vue'
import ChatStep from '../components/charlie/ChatStep.vue'
import PaymentStep from '../components/charlie/PaymentStep.vue'

const store = useGameStore()
const stepComponents = {
  roulette: RouletteStep,
  smallWin: SmallWinStep,
  bigWin: BigWinStep,
  operatorConnect: OperatorConnectStep,
  chat: ChatStep,
  payment: PaymentStep,
}

const mainEl = ref(null)
const stepContainerEl = ref(null)

function clearTransitionStyles(el) {
  if (!el) return
  el.style.removeProperty('opacity')
  el.style.removeProperty('transform')
  el.style.removeProperty('translate')
  el.style.removeProperty('rotate')
  el.style.removeProperty('scale')
}

// Scroll to top on step change
watch(() => store.currentStep, async () => {
  await nextTick()
  if (stepContainerEl.value) {
    stepContainerEl.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
})
</script>

<template>
  <div class="section" ref="mainEl">
    <AppHeader />
    <hr class="charlie" style="width: 100%;" />

    <div class="step-container" ref="stepContainerEl">
      <Transition name="step-fade" mode="out-in" @after-enter="clearTransitionStyles">
        <component :is="stepComponents[store.currentStep]" :key="store.currentStep" />
      </Transition>
    </div>

    <hr class="charlie cf" style="width: 100%;" />
    <AppFooter />
  </div>
</template>

<style scoped>
.step-container {
  min-height: 500px;
}
.step-fade-enter-active {
  transition: opacity 0.4s ease;
}
.step-fade-leave-active {
  transition: opacity 0.25s ease;
}
.step-fade-enter-from,
.step-fade-leave-to {
  opacity: 0;
}
</style>
