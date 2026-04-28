<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { useGameStore } from '../../stores/game.js'

const store = useGameStore()
const stepEl = ref(null)
const bigAudio = new Audio('/assets/images/big.mp3')

onMounted(() => {
  bigAudio.play().catch(() => {})
  gsap.fromTo(stepEl.value,
    { opacity: 0, scale: 0.85, filter: 'blur(12px)' },
    { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.9, ease: 'back.out(1.4)', clearProps: 'all' }
  )
  bigConfetti()
})

function bigConfetti() {
  const canvas = document.getElementById('big-confetti-canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  const pieces = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: Math.random() * 16 + 6,
    h: Math.random() * 8 + 4,
    color: `hsl(${Math.random() * 60 + 30},90%,60%)`,
    rot: Math.random() * Math.PI * 2,
    vx: (Math.random() - 0.5) * 4,
    vy: Math.random() * 5 + 2,
  }))

  let frame
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    pieces.forEach((p) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      ctx.restore()
      p.x += p.vx
      p.y += p.vy
      p.rot += 0.06
      if (p.y > canvas.height) {
        p.y = -20
        p.x = Math.random() * canvas.width
      }
    })
    frame = requestAnimationFrame(draw)
  }
  draw()
  setTimeout(() => cancelAnimationFrame(frame), 6000)
}

function connectOperator() {
  gsap.to(stepEl.value, {
    opacity: 0, y: -30, duration: 0.4, onComplete: () => store.goTo('operatorConnect'),
  })
}
</script>

<template>
  <div class="gamediv" ref="stepEl" style="position: relative;">
    <canvas id="big-confetti-canvas" style="z-index:2;position:absolute;pointer-events:none;inset:0;"></canvas>
    <div class="lay1">
      <div class="lay2">
        <div class="roulettetop">
          <p>Крупнейшая ежегодная акция от самых популярных магазинов страны</p>
        </div>
        <div id="filter" class="roulette_go">
          <div class="roulette">
            <p class="lentap">КРУПНЫЙ ВЫИГРЫШ ПОЗДРАВЛЯЕМ !</p>
            <img class="wincard1" src="/assets/images/big-win.jpeg" />
            <div class="code">
              <p class="promo">315 000 РУБЛЕЙ</p>
            </div>
            <div class="info3flex">
              <p class="wio">
                Вы выиграли денежный приз. Для получения выигрыша мы соединим Вас с оператором.
                Нажмите на кнопку ниже для продолжения
              </p>
              <div class="www"></div>
            </div>
            <div class="info2flex">
              <p style="text-align: center;">Нажмите на кнопку ниже чтобы связаться с оператором</p>
            </div>
            <button id="button" class="roulette__btn" @click="connectOperator">
              Нажмите для получения выигрыша<span class="cifra"></span>
            </button>
            <br /><br /><br />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
