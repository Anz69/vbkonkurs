import { ref } from 'vue'
import { gsap } from 'gsap'

const ITEM_WIDTH = 130
const VISIBLE_ITEMS = 5
const TOTAL_ITEMS_IN_DOM = 30

export function useRoulette(listEl) {
  const spinning = ref(false)

  const clickAudio = new Audio('/assets/images/click.mp3')
  const okayAudio = new Audio('/assets/images/okay.mp3')
  const bigAudio = new Audio('/assets/images/big.mp3')

  function playClick() {
    clickAudio.currentTime = 0
    clickAudio.play().catch(() => {})
  }
  function playOkay() {
    okayAudio.currentTime = 0
    okayAudio.play().catch(() => {})
  }
  function playBig() {
    bigAudio.currentTime = 0
    bigAudio.play().catch(() => {})
  }

  function spinTo(targetIndex, isFinal) {
    return new Promise((resolve) => {
      if (!listEl.value) { resolve(); return }
      spinning.value = true

      // Calculate target offset — land on item at targetIndex in the center slot
      const centerOffset = Math.floor(VISIBLE_ITEMS / 2)
      const loops = isFinal ? 6 : 4
      const totalItems = TOTAL_ITEMS_IN_DOM
      const targetPos = -(targetIndex - centerOffset + loops * totalItems) * ITEM_WIDTH

      // Play drum roll sound repeatedly while spinning
      playClick()
      const clickInterval = setInterval(playClick, 180)

      gsap.to(listEl.value, {
        x: targetPos,
        duration: isFinal ? 6 : 3.5,
        ease: 'power4.out',
        onComplete: () => {
          clearInterval(clickInterval)
          spinning.value = false
          if (isFinal) playBig()
          else playOkay()
          resolve()
        },
      })
    })
  }

  return { spinning, spinTo }
}
