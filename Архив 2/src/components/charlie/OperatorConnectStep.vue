<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { useGameStore } from '../../stores/game.js'

const store  = useGameStore()
const wrapEl = ref(null)
const count  = ref(6)
const count2 = ref('человек')

let timer = null

onMounted(() => {
  gsap.fromTo(wrapEl.value,
    { opacity: 0, y: 30, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', clearProps: 'all' }
  )

  let n = 6
  timer = setInterval(() => {
    n--
    count.value = n
    count2.value = n === 1 ? 'человек' : (n > 1 ? 'человека' : 'человек')

    if (n <= 0) {
      clearInterval(timer)
      setTimeout(() => {
        gsap.to(wrapEl.value, { opacity: 0, y: -30, duration: 0.4,
          onComplete: () => store.goTo('chat') })
      }, 600)
    }
  }, 2000)
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <div class="gamediv" ref="wrapEl">
    <div class="lay1">
      <div class="lay2">
        <div class="roulettetop">
          <p>Крупнейшая ежегодная акция от самых популярных магазинов страны</p>
        </div>

        <div id="filter" class="roulette_go">
          <div class="roulette">
            <p class="lentap">СОЕДИНЕНИЕ С ОПЕРАТОРОМ</p>

            <div class="code g4">
              <p class="promo atm">315 000 РУБЛЕЙ</p>
            </div>

            <!-- Animated avatar -->
            <div class="operator-avatar">
              <img
                src="/assets/images/wired-lineal-268-avatar-man.2a7347c3a0901c7a2824.gif"
                class="wincard1"
                style="box-shadow: none; width: 350px; height: 350px; object-fit: cover;"
              />
            </div>

            <p class="opload" style="font-size:24px;">
              Ищем для вас свободного оператора
              <img src="/assets/images/359.772d72cd74068c136c1c.gif" style="width: 30px; height: 30px;" />
            </p>

            <p class="opload" style="font-size:24px;">
              Перед вами в очереди&nbsp;<span id="count" class="big">{{ count }}</span>&nbsp;<span id="count2">{{ count2 }}</span>
            </p>

            <div class="info3flex">
              <div class="www"></div>
              <p class="wird">Среднее время ответа оператора ~15 секунд</p>
            </div>

            <br /><br /><br />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.promo.atm {
  font-size: 26px;
  color: #fff;
  font-weight: bold;
  text-align: center;
}
.opload {
  text-align: center;
  color: #fff;
  margin: 12px 0 6px;
  font-size: 15px;
}
.opload.m1 {
  margin-top: 8px;
}
.big {
  font-size: 1.6em;
  font-weight: bold;
  color: #ffe066;
}
.operator-avatar {
  text-align: center;
  margin: 10px 0;
}
.search-dots {
  width: 24px;
  height: 24px;
  vertical-align: middle;
  margin-left: 4px;
}
</style>
