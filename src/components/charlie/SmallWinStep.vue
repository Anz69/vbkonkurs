<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { useGameStore } from '../../stores/game.js'

const store = useGameStore()
const wrapEl = ref(null)
const cardEl = ref(null)

// Last won prize
const prize = store.prizes[store.prizes.length - 1]

const remaining = store.spinsLeft  // still > 0 because not final spin yet

onMounted(() => {
  // Entrance
  gsap.fromTo(wrapEl.value,
    { opacity: 0, y: 40, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', clearProps: 'all' }
  )
  gsap.fromTo(cardEl.value,
    { opacity: 0, scale: 0.82, filter: 'blur(8px)' },
    { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.7, delay: 0.2, ease: 'back.out(1.5)', clearProps: 'all' }
  )

  // Confetti burst
  spawnConfetti()
})

function spawnConfetti() {
  const colors = ['#ff0', '#f0f', '#0ff', '#0f0', '#f80', '#fff']
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div')
    el.style.cssText = `
      position:fixed; width:10px; height:10px; border-radius:2px;
      background:${colors[i % colors.length]};
      left:${Math.random() * 100}vw;
      top:-20px;
      z-index:9999;
      pointer-events:none;
    `
    document.body.appendChild(el)
    gsap.to(el, {
      y: window.innerHeight + 40,
      x: (Math.random() - 0.5) * 200,
      rotation: Math.random() * 720,
      duration: 1.5 + Math.random() * 1.5,
      delay: Math.random() * 0.5,
      ease: 'power1.in',
      onComplete: () => el.remove(),
    })
  }
}

function copyCode() {
  navigator.clipboard?.writeText(prize.code).catch(() => {})
}

function spinAgain() {
  gsap.to(wrapEl.value, { opacity: 0, y: -30, duration: 0.35,
    onComplete: () => store.goTo('roulette') })
}
</script>

<template>
  <div class="gamediv" ref="wrapEl">
    <div class="lay1">
      <div class="lay2">
        <div class="roulettetop">
          <p id="scr">Крупнейшая ежегодная акция от самых популярных магазинов страны</p>
        </div>

        <div id="filter" class="roulette_go">
          <div class="roulette">
            <p class="lentap">ПОЗДРАВЛЯЕМ С ВЫИГРЫШЕМ</p>

            <img ref="cardEl" class="wincard1" :src="prize?.img || '/assets/images/9.df0803bbea7fa39c5374.jpg'" />

            <div class="code">
              <p class="lentap vbbb">{{ prize?.title }}</p>
              <p class="promo">
                {{ prize?.code }}
                <img
                  @click="copyCode"
                  style="cursor:pointer;"
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAD1BMVEVHcEz///////////////8T4DEaAAAABHRSTlMAF9d4Ol15uQAAAGhJREFUeNrt0SEOgAAMxdABu/+ZkU3GFxUEw+qfaoV6VnUUSXJiLGmMJhhNMJpgYlcg2kAweQIGgokTMBBMIo2BYCJpDASTyDRiAkYTTCoSjCYYTzCeYDzBGDJ6l+SWLFnyU/JsyQfkBtTLHkOgp4SXAAAAAElFTkSuQmCC"
                />
              </p>
            </div>

            <div class="info3flex">
              <p class="wio">Активируйте ваш промокод при следующем заказе. Скидка действует на любой товар из каталога!</p>
              <div class="www"></div>
            </div>

            <div class="info2flex">
              <p>Остались ещё <span class="mig">{{ remaining }}</span> бесплатные попытки</p>
              <img src="data:image/gif;base64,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" />
            </div>

            <button id="button" class="roulette__btn" @click="spinAgain">
              Крутить ещё раз<span class="cifra"></span>
            </button>

            <br /><br /><br />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
