<script setup>
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const headerEl = ref(null)

onMounted(() => {
  gsap.fromTo(headerEl.value,
    { y: -50, opacity: 0, filter: 'blur(8px)' },
    { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', clearProps: 'all' }
  )
})
</script>

<template>
  <div ref="headerEl" class="top">
    <div class="header"></div>
    <div class="topcenter">
      <img class="box1" src="/assets/images/box.3af34c06dfa92629e9c3.webp" />
      <img class="box2" src="/assets/images/box2.7c398908d2b8ff5c9bff.png" />
      <img class="cc1" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc2" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc3" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc4" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc5" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc6" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc7" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="cc8" src="/assets/images/cc5.59e820be6af2d2e73240.png" />
      <img class="star" src="/assets/images/star.8eed6b0af5bd7189c444.webp" />
      <img class="star2" src="/assets/images/star.8eed6b0af5bd7189c444.webp" />
      <img class="gift1" src="/assets/images/gift1.72a9338ddf46c87cef90.png" />
      <img class="logo2" src="/assets/images/logo2.4a9d8accd3bb5b1b6b7d.png" />
      <img class="logo3" src="/assets/images/logo3.3213fab10944ca343dfd.png" />
      <img class="logo8" src="/assets/images/logo8.e503125f73ac5172ba10.png" />
      <img class="logo9" src="/assets/images/logo9.f496b8edcca5bd41d6c6.png" />
      <div class="toptext">
        <p class="text1">ОФИЦИАЛЬНЫЙ РОЗЫГРЫШ</p>
        <p class="text2">1 000 000 ₽</p>
        <p class="text3">Акция от интернет магазинов</p>
      </div>
      <div class="windows">
        <div class="window">
          <p><span>145</span> СЕРТИФИКАТОВ</p>
        </div>
        <div class="window">
          <p><span>35</span> СМАРТФОНОВ</p>
        </div>
        <div class="window">
          <p><span>5</span> ПУТЁВОК</p>
        </div>
      </div>
    </div>
  </div>
</template>
