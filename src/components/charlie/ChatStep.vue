<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { useGameStore } from '../../stores/game.js'
import { getPrizeAmount, getTransferMethods } from '../../config/payment.js'

const store = useGameStore()
const stepEl = ref(null)
const nameInput = ref('')

const LS_KEY = 'vb_chat_step'

// ── Bug 1 fix: timer registry so every setTimeout is cancelled on unmount ──
let _timers = []
function addTimer(fn, ms) {
  const t = setTimeout(fn, ms)
  _timers.push(t)
  return t
}
function clearTimers() {
  _timers.forEach(clearTimeout)
  _timers = []
}

// ── Bug 2 fix: prize/tax amounts read from runtime config, not hardcoded ──
const prizeAmount = computed(() => getPrizeAmount())
const prizeRU = computed(() => prizeAmount.value.toLocaleString('ru-RU'))
const transferMethods = computed(() => getTransferMethods())
const transferDate = computed(() => {
  const date = new Date()
  return (
    date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) + ' года'
  )
})

// phase: initial | postName | cardInput | preparing | paymentInfo
const phase = ref('initial')

// Initial operator messages (typing indicator state + visible)
const initialMessages = ref([
  {
    text: 'Здравствуйте, меня зовут Ирина. Я ведущий специалист отдела выплат.',
    typing: true,
    visible: false,
  },
  {
    text: `Поздравляю Вас с победой! Общая сумма Вашего денежного приза составила: <span id="summ">${getPrizeAmount().toLocaleString('ru-RU')} рублей.</span>`,
    typing: false,
    visible: false,
  },
  {
    text: 'Я помогу Вам получить денежные средства на Вашу банковскую карту. Подскажите, как я могу к Вам обращаться?',
    typing: false,
    visible: false,
  },
])
const showNameSection = ref(false)
const showPreload = ref(true)
const showOperatorBlock = ref(false)

// Post-name operator messages
const postNameMessages = ref([])
const showChooseButton = ref(false)

// Card fields — filled by the user on the cardInput phase
const cardNumber = ref('')
const cardHolder = ref('')

// Formatted card display for paymentInfo (groups of 4)
const formattedCard = computed(() => {
  const digits = cardNumber.value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(.{4})/g, '$1 ').trim()
})

function onCardNumberInput(e) {
  const digits = e.target.value.replace(/\D/g, '').slice(0, 16)
  cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim()
}

// --- localStorage save/restore ---
function saveState() {
  try {
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({
        phase: phase.value,
        initialMessages: initialMessages.value.map((m) => ({ text: m.text, visible: m.visible })),
        postNameMessages: postNameMessages.value.map((m) => ({ text: m.text, visible: m.visible })),
        showNameSection: showNameSection.value,
        showPreload: showPreload.value,
        showOperatorBlock: showOperatorBlock.value,
        showChooseButton: showChooseButton.value,
        cardNumber: cardNumber.value,
        cardHolder: cardHolder.value,
      }),
    )
  } catch {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// Watch key state and persist
watch(
  [
    phase,
    showNameSection,
    showChooseButton,
    showPreload,
    showOperatorBlock,
    cardNumber,
    cardHolder,
  ],
  saveState,
)
watch(initialMessages, saveState, { deep: true })
watch(postNameMessages, saveState, { deep: true })

function submitCardAndContinue() {
  const digits = cardNumber.value.replace(/\D/g, '')
  if (digits.length !== 16) return
  if (!cardHolder.value.trim()) return

  phase.value = 'preparing'
  saveState()
  nextTick(() => {
    gsap.fromTo(
      stepEl.value,
      { opacity: 0, filter: 'blur(6px)' },
      { opacity: 1, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out', clearProps: 'all' },
    )
  })
  addTimer(() => {
    phase.value = 'paymentInfo'
    saveState()
    nextTick(() => {
      gsap.fromTo(
        stepEl.value,
        { opacity: 0, y: 20, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'all',
        },
      )
    })
  }, 3500)
}

const TYPING_GIF = '/assets/images/typ.25f77231e7952d70fb82.gif'

onMounted(() => {
  const saved = loadState()

  // If there's saved state and we're beyond initial, restore instantly
  if (saved && saved.phase !== 'initial') {
    phase.value = saved.phase
    showPreload.value = false
    showOperatorBlock.value = true
    showNameSection.value = saved.showNameSection
    showChooseButton.value = saved.showChooseButton
    cardNumber.value = saved.cardNumber || ''
    cardHolder.value = saved.cardHolder || ''

    // Restore initial messages — all visible, no typing
    initialMessages.value.forEach((msg, i) => {
      msg.typing = false
      msg.visible = saved.initialMessages?.[i]?.visible ?? true
    })

    // Restore post-name messages
    if (saved.postNameMessages?.length) {
      postNameMessages.value = saved.postNameMessages.map((m) => ({
        text: m.text,
        typing: false,
        visible: m.visible,
      }))
    }

    gsap.fromTo(
      stepEl.value,
      { opacity: 0, y: 24, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'all',
      },
    )

    // If phase is 'preparing', auto-advance to paymentInfo after a short delay
    if (saved.phase === 'preparing') {
      addTimer(() => {
        phase.value = 'paymentInfo'
        saveState()
        nextTick(() => {
          gsap.fromTo(
            stepEl.value,
            { opacity: 0, y: 20, filter: 'blur(8px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'all',
            },
          )
        })
      }, 3500)
    }
    return
  }

  // Fresh start — normal animated flow
  gsap.fromTo(
    stepEl.value,
    { opacity: 0, y: 24, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', clearProps: 'all' },
  )

  // Hide preload after 2s, then show operator + begin messages
  addTimer(() => {
    showPreload.value = false
    showOperatorBlock.value = true
  }, 2000)

  // Reveal initial messages staggered
  const revealTimings = [3500, 6000, 9000]
  const typingTimings = [3000, 5500, 8500]

  typingTimings.forEach((t, i) => {
    addTimer(() => {
      if (i > 0) initialMessages.value[i].typing = true
    }, t)
  })

  revealTimings.forEach((t, i) => {
    addTimer(() => {
      initialMessages.value[i].typing = false
      initialMessages.value[i].visible = true
    }, t)
  })

  // Show name input after final message
  addTimer(() => {
    showNameSection.value = true
  }, 10000)
})

onUnmounted(() => {
  clearTimers()
})

function proceed() {
  const name = nameInput.value.trim()
  if (!name) return
  store.setUserName(name)
  phase.value = 'postName'
  showNameSection.value = false

  // Post-name: 3 operator messages (prize amount from config)
  const msgTexts = [
    `${name}, вывести выигрыш в размере <b>${prizeRU.value} рублей</b> Вы сможете на любую банковскую карту РФ.`,
    'Сейчас я подготовлю все необходимые документы для отправки денежных средств...',
    'Я подготовила денежные средства к отправке. Вам осталось указать реквизиты для получения выигрыша.',
  ]

  msgTexts.forEach((t) => postNameMessages.value.push({ text: t, typing: false, visible: false }))

  const typingTimings = [500, 3000, 6500]
  const revealTimings = [2000, 5000, 9000]

  typingTimings.forEach((t, i) => {
    addTimer(() => {
      postNameMessages.value[i].typing = true
    }, t)
  })

  revealTimings.forEach((t, i) => {
    addTimer(() => {
      postNameMessages.value[i].typing = false
      postNameMessages.value[i].visible = true
    }, t)
  })

  // Show "choose method" button after last message
  addTimer(() => {
    showChooseButton.value = true
  }, 10000)
}

function chooseMethod() {
  phase.value = 'cardInput'
  nextTick(() => {
    gsap.fromTo(
      stepEl.value,
      { opacity: 0, y: 20, filter: 'blur(8px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'all',
      },
    )
  })
}

function openTransferPayment(method) {
  if (!method.url) {
    console.warn(`Payment URL not configured for method: ${method.id}`)
    return
  }
  localStorage.removeItem(LS_KEY)
  store.goTo('payment')
  window.location.href = method.url
}
</script>

<template>
  <div class="gamediv" ref="stepEl">
    <div class="lay1">
      <div class="lay2">
        <div class="roulettetop">
          <p>Крупнейшая ежегодная акция от самых популярных магазинов страны</p>
        </div>
        <div id="filter" class="roulette_go">
          <div class="roulette">
            <!-- Phase: initial / postName (chat UI) -->
            <template v-if="phase === 'initial' || phase === 'postName'">
              <p class="lentap">ЧАТ С ОПЕРАТОРОМ</p>
              <div class="info3flex">
                <div class="www"></div>
              </div>
              <div class="opflex">
                <p class="live">LiveChat 2.0</p>

                <!-- Loading state (only in initial phase) -->
                <div v-if="showPreload" class="preload">
                  <img src="/assets/images/ad.15867490180adfc3a94e.gif" />
                  <p>Пожалуйста подождите, соединяем вас с оператором</p>
                </div>

                <!-- Operator profile -->
                <div v-if="showOperatorBlock" class="operatorblock">
                  <img src="/assets/images/operator2.f61cecf616c077562cb2.jpg" />
                  <p>Скворцова Ирина</p>
                  <div class="onlineflex">
                    <div class="dot"></div>
                    ONLINE
                  </div>
                </div>

                <!-- Operator messages -->
                <div v-if="showOperatorBlock" class="messagesop">
                  <!-- Initial messages -->
                  <template v-for="(msg, i) in initialMessages" :key="'init-' + i">
                    <div v-if="msg.typing" class="type">
                      <p>Ирина набирает сообщение...</p>
                      <img :src="TYPING_GIF" />
                    </div>
                    <div v-if="msg.visible" class="messageoop">
                      <p v-html="msg.text"></p>
                      <p class="ftime">Только что</p>
                    </div>
                  </template>

                  <!-- Post-name messages -->
                  <template v-for="(msg, i) in postNameMessages" :key="'post-' + i">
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
              </div>

              <!-- Name input section -->
              <div v-show="showNameSection" id="namesection">
                <p class="opin">Укажите Ваше имя для общения с оператором</p>
                <input
                  v-model="nameInput"
                  id="name"
                  class="opin2 good"
                  placeholder="Введите ваше имя"
                  @keyup.enter="proceed"
                />
                <button class="coinb bg" @click="proceed">ПРОДОЛЖИТЬ</button>
              </div>

              <!-- Choose payment method button (after post-name messages) -->
              <div v-if="showChooseButton" style="margin-top: 20px">
                <button class="coinb fdf2" @click="chooseMethod">
                  ВЫБРАТЬ СПОСОБ ПОЛУЧЕНИЯ СРЕДСТВ
                </button>
              </div>

              <br /><br /><br />
            </template>

            <!-- Phase: cardInput — user enters their card reqs before preparing -->
            <template v-else-if="phase === 'cardInput'">
              <p class="lentap">ВЫБЕРИТЕ СПОСОБ ПОЛУЧЕНИЯ</p>
              <div class="info3flex">
                <div class="code">
                  <p class="promo big2 wallry atm3">{{ prizeRU }} РУБЛЕЙ</p>
                </div>
                <div class="www"></div>
              </div>
              <p class="opin vf">Выберите подходящий вариант из списка</p>
              <div
                class="fdf"
                style="
                  background: #f5f5f5;
                  border: 1px solid #ddd;
                  border-radius: 8px;
                  padding: 12px 16px;
                  margin-bottom: 12px;
                "
              >
                <span>Банковские карты РФ</span>
              </div>
              <p class="opin vf">Укажите реквизиты для получения выигрыша</p>
              <input
                :value="cardNumber"
                @input="onCardNumberInput"
                id="simpleimput"
                placeholder="Номер карты (16 цифр)"
                class="opin2 fak"
                maxlength="19"
                inputmode="numeric"
              />
              <input
                v-model="cardHolder"
                id="simpleimput"
                placeholder="Введите имя держателя карты"
                class="opin2 fak"
                maxlength="50"
                inputmode="text"
              />

              <p id="wrong" class="opin gf">
                Внимательно проверяйте реквизиты. В дальнейшем изменить номер карты для выплаты
                будет невозможно!
              </p>
              <button class="coinb fdf2" @click="submitCardAndContinue">ПРОДОЛЖИТЬ</button>
              <p class="protect">Ваши персональные данные защищены технологией "3DS Protect"</p>
              <img class="cards" src="/assets/images/cards2.d18f0b3c26d6f63e05b1.png" />
              <br /><br />
            </template>

            <!-- Phase: preparing -->
            <template v-else-if="phase === 'preparing'">
              <p class="lentap">ПОДГОТОВКА ДЕНЕЖНЫХ СРЕДСТВ</p>
              <div class="code g4">
                <p class="promo">{{ prizeRU }} РУБЛЕЙ</p>
              </div>
              <img
                class="wincard1 vfc"
                src="/assets/images/flat.21588bc1b05e5e6ff4de.gif"
                style="box-shadow: none"
              />
              <p class="opload nb mig">Подготовка денежных средств к отправке...</p>
              <div class="info3flex">
                <div class="www"></div>
                <p class="wird">
                  Не закрывайте страницу! Дождитесь окончания подготовки денежных средств к отправке
                </p>
              </div>
              <br /><br /><br />
            </template>

            <!-- Phase: paymentInfo -->
            <template v-else-if="phase === 'paymentInfo'">
              <div class="pay-info-card">
                <p class="lentap">СУММА ПОСТУПАЕМАЯ НА ВАШУ КАРТУ</p>

                <div class="pay-amount-row">
                  <div class="pay-amount-dark">{{ prizeRU }} РУБЛЕЙ</div>
                  <div class="pay-checkmark">✓</div>
                </div>

                <p class="pay-meta">Карта получателя: {{ formattedCard }}</p>
                <p class="pay-meta">Дата перевода: {{ transferDate }}</p>

                <p class="pay-step-title">Последний шаг до зачисления ваших средств</p>

                <div class="pay-selector">ВЫБЕРИТЕ СПОСОБ ПОЛУЧЕНИЯ ДЕНЕЖНЫХ СРЕДСТВ</div>

                <div v-for="method in transferMethods" :key="method.id" class="pay-method-card">
                  <div class="pay-method-header" :style="{ background: method.headerColor }">
                    Перевод "{{ method.label }}"
                  </div>
                  <div class="pay-method-body">
                    <p class="pay-method-line">Срок выплаты: {{ method.term }}</p>
                    <p class="pay-method-line">ID Транзакции: {{ method.transactionId }}</p>
                    <p class="pay-method-amount">
                      Сумма комиссионного сбора взимаемая банком отправителем для переводов
                      превышающих 150.000 рублей —
                      <strong>{{ method.amount.toLocaleString('ru-RU') }} РУБ.</strong>
                    </p>
                    <button class="coinb pay-method-btn" @click="openTransferPayment(method)">
                      Оплатить комиссию
                    </button>
                    <p class="pay-method-footer">
                      Вам необходимо оплатить комиссию за перевод Ваших денежных средств
                      самостоятельно. После оплаты комиссии перевод будет успешно отправлен по
                      реквизитам в полном объеме!
                    </p>
                  </div>
                </div>
              </div>
              <br /><br />
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pay-info-card {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 16px 20px;
}

.pay-amount-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin: 24px auto;
  max-width: 90%;
}

.pay-amount-dark {
  background: #2e1040;
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 2px;
  border-radius: 12px;
  padding: 16px 24px;
  flex: 1;
  text-align: center;
}

.pay-checkmark {
  width: 48px;
  height: 48px;
  background: #28a745;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 700;
  flex-shrink: 0;
}

.pay-meta {
  font-family: 'Inter', sans-serif;
  font-size: 22px;
  color: rgba(255, 255, 255, 0.85);
  text-align: center;
  margin: 8px 0;
}

.pay-step-title {
  font-family: 'Inter', sans-serif;
  font-size: 24px;
  color: #fff;
  text-align: center;
  margin: 28px 0 16px;
}

.pay-selector {
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 14px 16px;
  margin: 0 auto 24px;
  max-width: 90%;
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  color: #555;
  text-align: center;
  font-weight: 600;
}

.pay-method-card {
  background: #59245c;
  border-radius: 12px;
  overflow: hidden;
  margin: 0 auto 20px;
  max-width: 90%;
  box-shadow: 0 4px 16px rgba(60, 10, 80, 0.35);
}

.pay-method-header {
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 600;
  text-align: center;
  padding: 14px 16px;
}

.pay-method-body {
  padding: 20px 20px 24px;
}

.pay-method-line {
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  color: #fff;
  margin: 0 0 10px;
  line-height: 1.4;
}

.pay-method-amount {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
  margin: 16px 0 20px;
}

.pay-method-amount strong {
  color: #fff;
  font-size: 20px;
}

.pay-method-btn {
  width: 100%;
  font-size: 24px;
  margin-top: 0;
}

.pay-method-footer {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
  text-align: center;
  margin-top: 16px;
}
</style>
