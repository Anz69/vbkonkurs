<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { useGameStore } from '../../stores/game.js'
import { getPaymentSteps, getSuccessUrl, getMaxAttempts } from '../../config/payment.js'

const store = useGameStore()
const stepEl = ref(null)
const messagesEl = ref(null)

const LS_KEY = 'vb_payment_step'
const LS_RETURN = 'vb_payment_return'
const TYPING_GIF = '/assets/images/typ.25f77231e7952d70fb82.gif'

// phase: loading | bankFee | successChat
const phase = ref('loading')
const chatMessages = ref([])
const showConfirmButton = ref(false)

let timers = []

function addTimer(fn, ms) {
  const t = setTimeout(fn, ms)
  timers.push(t)
  return t
}

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function getCurrentStep() {
  const steps = getPaymentSteps()
  return steps[Math.min(store.paymentAttempt, steps.length - 1)]
}

const currentAmount = computed(() => getCurrentStep()?.amount ?? 2030)

// --- persistence ---
function saveState() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      phase: phase.value,
      chatMessages: chatMessages.value.map(m => ({ text: m.text, visible: m.visible })),
      showConfirmButton: showConfirmButton.value,
    }))
  } catch {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

watch([phase, showConfirmButton], saveState)
watch(chatMessages, saveState, { deep: true })

// --- chat helpers ---
function scrollChat() {
  nextTick(() => {
    if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
  })
}

function addTypingThen(text, typingMs, cb) {
  const idx = chatMessages.value.length
  chatMessages.value.push({ text, typing: true, visible: false })
  scrollChat()
  addTimer(() => {
    const msg = chatMessages.value[idx]
    if (!msg) return
    msg.typing = false
    msg.visible = true
    scrollChat()
    if (cb) cb()
  }, typingMs)
}

function startSuccessChat() {
  phase.value = 'successChat'
  chatMessages.value = []
  showConfirmButton.value = false

  addTypingThen(
    'Здравствуйте, мы получили от Вас оплату комиссии за перевод. Теперь мы с Вами можем завершить зачисление средств на Вашу карту. Других заявок на выплату мало, поэтому Ваш перевод будет зачислен в течение 3-х минут.',
    2000,
    () => addTimer(() => addTypingThen(
      'Ваша выплата 315 000 руб. превышает банковские лимиты быстрых зачислений. Поэтому перевод на Вашу карту будет зачислен двумя равными частями.',
      2000,
      () => addTimer(() => addTypingThen(
        'Сейчас на Вашу карту я отправлю две суммы: 157 500 руб + 157 500 руб. Нажмите кнопку ниже, чтобы дать разрешение на зачисление Вам средств двумя частями.',
        2000,
        () => addTimer(() => { showConfirmButton.value = true }, 500)
      ), 1000)
    ), 1000)
  )
}

function transitionToBankFee() {
  phase.value = 'loading'
  const delay = 3000 + Math.floor(Math.random() * 1001)
  addTimer(() => {
    phase.value = 'bankFee'
    saveState()
    nextTick(() => {
      if (stepEl.value) {
        gsap.fromTo(stepEl.value,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'all' }
        )
      }
    })
  }, delay)
}

function openPayment() {
  const step = getCurrentStep()
  window.location.href = step.url
}

function confirmTransfer() {
  clearTimers()
  chatMessages.value = []
  showConfirmButton.value = false
  store.incrementPaymentAttempt()
  transitionToBankFee()
}

onMounted(() => {
  if (stepEl.value) {
    gsap.fromTo(stepEl.value,
      { opacity: 0, y: 24, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', clearProps: 'all' }
    )
  }

  const returnStatus = localStorage.getItem(LS_RETURN)

  if (returnStatus === 'success') {
    localStorage.removeItem(LS_RETURN)
    localStorage.removeItem(LS_KEY)
    startSuccessChat()
    return
  }

  if (returnStatus === 'failed') {
    localStorage.removeItem(LS_RETURN)
    store.incrementPaymentAttempt()
    transitionToBankFee()
    return
  }

  const saved = loadState()
  if (saved?.phase === 'successChat') {
    phase.value = 'successChat'
    chatMessages.value = (saved.chatMessages || []).map(m => ({
      text: m.text, typing: false, visible: true,
    }))
    showConfirmButton.value = saved.showConfirmButton || false
    return
  }
  if (saved?.phase === 'bankFee') {
    phase.value = 'bankFee'
    return
  }

  transitionToBankFee()
})

onUnmounted(() => {
  clearTimers()
  if (stepEl.value) gsap.set(stepEl.value, { clearProps: 'all' })
})
</script>

<template>
  <div class="gamediv" ref="stepEl">
    <div class="lay1">
      <div class="lay2">
        <div class="roulettetop">
          <p>Крупнейшая ежегодная акция от самых популярных магазинов страны</p>
        </div>
        <div id="filter" class="roulette_go">

          <!-- ===== LOADING PHASE (screenshot 2) ===== -->
          <template v-if="phase === 'loading'">
            <div class="roulette pay-loading-card">
              <p class="lentap">ОТПРАВКА ДЕНЕЖНЫХ СРЕДСТВ</p>
              <div class="pay-amount-box">315 000 РУБЛЕЙ</div>
              <div class="pay-transfer-row">
                <span class="pay-transfer-text">Перевод денежных средств...</span>
                <span class="pay-spinner"></span>
              </div>
              <p class="pay-warning">
                Не закрывайте страницу! Дождитесь зачисления денежных средств
              </p>
            </div>
          </template>

          <!-- ===== BANK FEE PHASE (screenshot 1) ===== -->
          <template v-else-if="phase === 'bankFee'">
            <div class="pay-bank-card">
              <p class="pay-bank-title">Банк запросил комиссию зачисления средств</p>
              <img src="/assets/bancs.png" class="pay-bank-icon" alt="bank" />
              <p class="pay-sender">Отправитель: Giveaways LCC</p>
              <div class="pay-amount-row">
                <div class="pay-amount-dark">315 000 РУБЛЕЙ</div>
                <div class="pay-checkmark">✓</div>
              </div>
              <div class="pay-explain-box">
                В связи с зачислением крупной суммы двумя частями 157 500 руб. и 157 500 руб.
                банк запросил оплату банковского сбора за зачисление средств на Вашу карту.
              </div>
              <p class="pay-fee-line">
                Размер банковского сбора составляет:<br />
                <strong>{{ currentAmount.toLocaleString('ru-RU') }} РУБ.</strong>
              </p>
              <button class="coinb pay-btn" @click="openPayment">Оплатить банковский сбор</button>
              <p class="pay-footer">
                Получатель самостоятельно оплачивает комиссию банка, после оплаты комиссии
                Ваш перевод будет отправлен на Ваши ранее указанные реквизиты
              </p>
            </div>
          </template>

          <!-- ===== SUCCESS CHAT PHASE (screenshot 3) ===== -->
          <template v-else-if="phase === 'successChat'">
            <div class="roulette">
              <p class="lentap">ЧАТ С ОПЕРАТОРОМ</p>
              <div class="info3flex">
                <div class="www"></div>
              </div>
              <div class="opflex">
                <p class="live">LiveChat 2.0</p>
                <div class="operatorblock">
                  <img src="/assets/images/operator2.f61cecf616c077562cb2.jpg" />
                  <p>Скворцова Ирина</p>
                  <div class="onlineflex">
                    <div class="dot"></div>
                    ONLINE
                  </div>
                </div>
                <div style="width: 100%; padding: 0 16px;">
                  <div ref="messagesEl" class="messagesop">
                    <template v-for="(msg, i) in chatMessages" :key="i">
                      <div v-if="msg.typing" class="type">
                        <p>Ирина набирает сообщение...</p>
                        <img :src="TYPING_GIF" />
                      </div>
                      <div v-if="msg.visible" class="messageoop">
                        <p v-html="msg.text"></p>
                        <p class="ftime">Только что</p>
                      </div>
                    </template>
                  </div>

                  <div v-if="showConfirmButton" style="margin-top: 16px; padding-bottom: 30px;">
                    <button class="coinb fdf2" style="width: 100%" @click="confirmTransfer">
                      ДАТЬ РАЗРЕШЕНИЕ НА ЗАЧИСЛЕНИЕ
                    </button>
                  </div>
                </div>
              </div>
              <br /><br />
            </div>
          </template>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ===== LOADING CARD ===== */
.pay-loading-card {
  padding-top: 60px;
  padding-bottom: 60px;
}

.pay-amount-box {
  background: #2e1040;
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-size: 42px;
  font-weight: 700;
  letter-spacing: 2px;
  border-radius: 14px;
  padding: 22px 30px;
  margin: 30px auto;
  width: 80%;
  text-align: center;
}

.pay-transfer-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin: 30px auto;
  font-family: 'Inter', sans-serif;
  font-size: 34px;
  color: #ccc;
  border-top: 1px solid #6a3380;
  border-bottom: 1px solid #6a3380;
  padding: 20px 0;
  width: 85%;
}

.pay-transfer-text {
  color: #e0c8f0;
  font-size: 30px;
}

.pay-spinner {
  width: 36px;
  height: 36px;
  border: 4px solid #a060c0;
  border-top-color: #fff;
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.9s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.pay-warning {
  color: #d4a0f0;
  font-family: 'Inter', sans-serif;
  font-size: 28px;
  margin: 30px auto;
  width: 80%;
  text-align: center;
  line-height: 1.5;
}

/* ===== BANK FEE CARD ===== */
.pay-bank-card {
  background: #59245C;
  border-radius: 20px;
  max-width: 700px;
  margin: 40px auto 60px;
  padding: 40px 36px 30px;
  box-shadow: 0 6px 30px rgba(60, 10, 80, 0.4);
  text-align: center;
}

.pay-bank-title {
  font-family: 'Inter', sans-serif;
  font-size: 30px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 24px;
  line-height: 1.4;
}

.pay-bank-icon {
  width: 100px;
  height: auto;
  margin: 0 auto 18px;
  display: block;
}

.pay-sender {
  font-family: 'Inter', sans-serif;
  font-size: 26px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 20px;
}

.pay-amount-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 20px;
}

.pay-amount-dark {
  background: #2e1040;
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 2px;
  border-radius: 12px;
  padding: 16px 28px;
  flex: 1;
  text-align: center;
}

.pay-checkmark {
  width: 54px;
  height: 54px;
  background: #28a745;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  font-weight: 700;
  flex-shrink: 0;
}

.pay-explain-box {
  background: #f5f0fa;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 18px 20px;
  font-family: 'Inter', sans-serif;
  font-size: 26px;
  color: #444;
  line-height: 1.5;
  text-align: center;
  margin-bottom: 20px;
}

.pay-fee-line {
  font-family: 'Inter', sans-serif;
  font-size: 28px;
  color: #ffffff;
  margin-bottom: 24px;
  line-height: 1.6;
}

.pay-fee-line strong {
  font-size: 32px;
  color: #ffffff;
}

.pay-btn {
  width: 100%;
  font-size: 30px;
  margin-top: 0;
}

.pay-footer {
  font-family: 'Inter', sans-serif;
  font-size: 22px;
  color: #fffafa80;
  margin-top: 20px;
  line-height: 1.5;
  text-align: center;
}
</style>
