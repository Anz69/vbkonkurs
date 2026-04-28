<script setup>
import { ref, computed, onMounted } from 'vue'
import { gsap } from 'gsap'
import { useGameStore } from '../../stores/game.js'
import { spinTargets } from '../../config/roulette.js'

const store = useGameStore()
const listEl  = ref(null)
const btnEl   = ref(null)
const wrapEl  = ref(null)
const spinning = ref(false)

// Item sequence — full filenames under /assets/images/.
// Must contain the three target images from spinTargets.
const baseSeq = [
  'big-win.jpeg','1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','16.jpg','big-win.jpeg','6.jpg','7.jpg',
  '9.df0803bbea7fa39c5374.jpg','8.jpg','9.jpg','10.jpg','11.jpg','16.jpg',
  '1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','big-win.jpeg','16.jpg','6.jpg','7.jpg',
  '9.df0803bbea7fa39c5374.jpg','8.jpg','9.jpg','10.jpg','11.jpg',
]
// Repeat 5 times for plenty of belt length
const items = [...baseSeq,...baseSeq,...baseSeq,...baseSeq,...baseSeq,...baseSeq,...baseSeq,...baseSeq,...baseSeq,...baseSeq]

// Will be measured on mount from actual rendered item
let ITEM_W = 383 // fallback

// Step between items: distance from left-edge to left-edge of adjacent items.
// Uses offsetLeft so CSS transforms on the list don't affect the result.
function measureItemStep() {
  const list = listEl.value
  if (!list) return ITEM_W
  const a = list.children[0]
  const b = list.children[1]
  if (a && b) {
    const step = b.offsetLeft - a.offsetLeft
    if (step > 0) return step
  }
  return ITEM_W
}

// Returns the translateX value that places item[idx]'s visual center
// exactly at the horizontal center of the window element.
// Uses offsetLeft + offsetWidth on the actual DOM element, so it's exact
// regardless of margins, padding, or sub-pixel rounding.
function xForCenter(idx) {
  const windowEl = listEl.value?.parentElement
  if (!windowEl) return 0
  const windowHalfW = windowEl.offsetWidth / 2
  const el = listEl.value.children[idx]
  if (el) {
    const naturalCenter = el.offsetLeft + el.offsetWidth / 2
    return windowHalfW - naturalCenter
  }
  // Fallback: assume items start at 0
  return windowHalfW - (idx * ITEM_W + ITEM_W / 2)
}

// Audio
const clickAudio = new Audio('/assets/images/click.mp3')
const okayAudio  = new Audio('/assets/images/okay.mp3')
const bigAudio   = new Audio('/assets/images/big.mp3')
function play(a) { try { a.currentTime = 0; a.play() } catch (_) {} }

// Spin counter text
const spinsText = computed(() => {
  const n = store.spinsLeft
  if (n >= 2) return 'бесплатные попытки'
  return 'последняя бесплатная попытка'
})

onMounted(() => {
  // Wait one frame for layout to stabilise, then set initial position
  requestAnimationFrame(() => {
    ITEM_W = measureItemStep()
    // Center item at index baseSeq.length*2 (start of 3rd repetition) in the window
    gsap.set(listEl.value, { x: xForCenter(baseSeq.length * 2) })
  })

  gsap.fromTo(wrapEl.value,
    { opacity: 0, y: 30, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', clearProps: 'all' }
  )
  gsap.fromTo(btnEl.value,
    { opacity: 0, scale: 0.85, filter: 'blur(6px)' },
    { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.6, delay: 0.3, ease: 'back.out(1.7)', clearProps: 'all' }
  )
})

function findTargetIndex(targetImage) {
  // Find the first occurrence of targetImage in baseSeq
  for (let i = 0; i < baseSeq.length; i++) {
    if (baseSeq[i] === targetImage) return i
  }
  return 0
}

function spin() {
  if (spinning.value || store.spinsLeft <= 0) return
  spinning.value = true

  const isFinal = store.spinsLeft === 1
  const spinNumber = 4 - store.spinsLeft // 1, 2, or 3

  // Look up configurable target
  const target = spinTargets.find(t => t.spinNumber === spinNumber)
  const targetImage = target ? target.targetImage : (isFinal ? '16' : baseSeq[Math.floor(Math.random() * 8) + 1])

  // Find where this image is in baseSeq
  const landIdx = findTargetIndex(targetImage)

  // Re-measure in case fonts/images settled after mount
  ITEM_W = measureItemStep()
  const curX = gsap.getProperty(listEl.value, 'x')

  // Calculate loops: more for final spin for dramatic effect
  const loops = isFinal ? 5 : (2 + Math.floor(Math.random() * 2))

  // globalIdx = exact index in the full `items` array we will land on
  const globalIdx = baseSeq.length * 2 + landIdx + loops * baseSeq.length

  // globalIdx already includes the loop distance, so xForCenter gives the exact
  // final resting position — GSAP travels all the way there in one smooth sweep.
  const perfectX = xForCenter(globalIdx)
  const finalX   = perfectX

  // Track item boundaries for tick sound
  let lastItemIndex = Math.floor(Math.abs(curX) / ITEM_W)

  gsap.to(listEl.value, {
    x: finalX,
    duration: isFinal ? 6.5 : 3.5,
    ease: 'power4.out',
    force3D: true,
    onUpdate() {
      const currentX = gsap.getProperty(listEl.value, 'x')
      const currentItemIndex = Math.floor(Math.abs(currentX) / ITEM_W)
      if (currentItemIndex !== lastItemIndex) {
        play(clickAudio)
        lastItemIndex = currentItemIndex
      }
    },
    onComplete() {
      // Always do a short "settle" snap to the mathematically perfect center.
      // requestAnimationFrame ensures the GPU transform has flushed to layout
      // before we measure, so getBoundingClientRect is pixel-accurate.
      requestAnimationFrame(() => {
        const targetEl  = listEl.value?.children[globalIdx]
        const windowEl  = listEl.value?.parentElement
        if (targetEl && windowEl) {
          const tRect  = targetEl.getBoundingClientRect()
          const wRect  = windowEl.getBoundingClientRect()
          const tCenter = (tRect.left + tRect.right) / 2
          const wCenter = (wRect.left + wRect.right) / 2
          const delta   = wCenter - tCenter          // positive = need to move right
          const snapX   = gsap.getProperty(listEl.value, 'x') + delta
          gsap.to(listEl.value, {
            x: snapX,
            duration: 0.45,
            ease: 'power2.out',
            onComplete: afterSnap,
          })
        } else {
          afterSnap()
        }
      })
    },
  })

  function afterSnap() {
    spinning.value = false
    store.decrementSpin()

    if (isFinal) {
      play(bigAudio)
      setTimeout(() => {
        gsap.to(wrapEl.value, { opacity: 0, y: -30, duration: 0.4,
          onComplete: () => store.goTo('bigWin') })
      }, 900)
    } else {
      play(okayAudio)
      const idx = store.spinsLeft === 2 ? 0 : 1
      store.addPrize(store.smallWinPrizes[idx])
      setTimeout(() => {
        gsap.to(wrapEl.value, { opacity: 0, y: -30, duration: 0.4,
          onComplete: () => store.goTo('smallWin') })
      }, 900)
    }
  }
}
</script>

<template>
  <div class="gamediv" ref="wrapEl">
    <div class="lay1">
      <div class="lay2">
        <div id="gn" class="roulettetop">
          <p>Крупнейшая ежегодная акция от самых популярных магазинов страны</p>
        </div>

        <div id="filter" class="roulette_go">
          <div class="roulette">
            <p class="lentap">ЛЕНТА ПОДАРКОВ</p>

            <!-- THE DRUM -->
            <div class="roulette__wraper">
              <div class="roulette__arrow roulette__arrow_down"></div>
              <div class="roulette__window">
                <ul class="roulette__list" ref="listEl">
                  <li v-for="(n, i) in items" :key="i" class="roulette__list-item">
                    <img class="roulette__list-img" :src="`/assets/images/${n}`" />
                  </li>
                </ul>
              </div>
              <div class="roulette__arrow roulette__arrow_up"></div>
            </div>

            <!-- Spin counter -->
            <div class="info2flex">
              <p>У тебя <span class="mig">{{ store.spinsLeft }}</span> {{ spinsText }}</p>
              <img src="data:image/gif;base64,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" />
            </div>

            <!-- Spin button -->
            <button
              ref="btnEl"
              id="button"
              class="roulette__btn"
              :disabled="spinning"
              @click="spin"
            >
              {{ spinning ? 'Ожидайте...' : 'Нажми чтобы вращать ленту' }}<span class="cifra"></span>
            </button>

            <!-- Prize history — shown after first win when returning to spin again -->
            <template v-if="store.prizes.length > 0">
              <p class="zaglav2">Вы уже выиграли:</p>
              <div v-for="(p, i) in store.prizes" :key="i" class="bonus">
                <p v-html="p.label.replace('\n', '<br>')"></p>
                <div class="promo">{{ p.code }}</div>
              </div>
            </template>

            <!-- Info block -->
            <div class="infoflex">
              <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADIBAMAAABfdrOtAAAAElBMVEVHcEz///////////////////+IGTx/AAAABXRSTlMAKWia5HVcOGwAAAEOSURBVHja7dxNCoJgFIXhW7YACZoX1NyBziNxAZVn/1sJolGpk+4xqvfdwIMm/UDnCyIiIkPrutOb9e0uplrUSqktY7xGSV1jtL3SOsVIhRKrpm6W+YYVkv9SGsl+KUslt43XVkruOHy37PdrofTK4WfL/XytJP+LslF653juoPQuQw+X//HqlF7/GUSGQEBAQP4IqeJeYUXiEQgICAjIOOJ/q+eTEQQEBASE3yd8kQABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB4X8rICAgIF+H/OYmyD+h8o/B/LM2/0Bv/qmhfzTpn3/6h6z+Sa5/XDz/TNo/+PZP1/0jfP9xAv6DEfxHPHBUBhERGboBasgrxCkmHaIAAAAASUVORK5CYII=" />
              <p>
                Принять участие в акции можно лишь один раз<br />
                Каждому участнику предоставляется 3 попытки<br />
                Все призы предоставленные спонсорами настоящие
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Override base.css fixed 43500px — let the window match the wrapper width */
.roulette__window {
  overflow: hidden;
  position: relative;
  width: 100% !important;
}

/* Force horizontal flex so GSAP translateX works */
.roulette__list {
  display: flex !important;
  flex-wrap: nowrap !important;
  list-style: none;
  padding: 0;
  margin: 0;
  will-change: transform;
}

.roulette__list-item {
  flex-shrink: 0;
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
