<script setup>
import { computed, onMounted, ref } from 'vue'
import order from '../buyerOrder.json'

const steps = [
  'Заявка получена',
  'Подбор позиций',
  'Предложение',
  'Отгрузка',
]

const scenarios = [
  {
    id: 'matching',
    name: 'Подбираем товары',
    stage: 1,
    title: 'Подбираем последнюю позицию',
    description:
      '9 из 10 позиций сопоставлены. По последней строке ищем подходящий товар.',
    payment: 'Не оплачено',
    paymentTone: 'unpaid',
    next: 'Пока ничего делать не нужно. Мы сообщим, когда завершим подбор.',
  },
  {
    id: 'offer',
    name: 'Предложение готово',
    stage: 2,
    title: 'Предложение по 9 позициям готово',
    description:
      'Счёт включает подобранные товары. Десятая позиция в него пока не вошла.',
    payment: 'Не оплачено',
    paymentTone: 'unpaid',
    next: 'Проверьте соответствие товаров и сроки. Счёт можно скачать ниже.',
  },
  {
    id: 'paid',
    name: 'Оплата получена',
    stage: 3,
    title: 'Готовим заказ к отгрузке',
    description:
      'Оплата отмечена в этом демонстрационном состоянии. Поставщик готовит подобранные позиции.',
    payment: 'Оплачено · демо',
    paymentTone: 'paid',
    next: 'Отгрузка ещё не началась. Статус изменится после передачи заказа перевозчику.',
  },
  {
    id: 'shipped',
    name: 'Передано в доставку',
    stage: 3,
    complete: true,
    title: 'Заказ передан в доставку',
    description:
      'Это демонстрационный этап. В реальном кабинете здесь появятся данные доставки.',
    payment: 'Оплачено · демо',
    paymentTone: 'paid',
    next: 'Покупателю не нужно ничего делать. Информация о доставке появится здесь.',
  },
]

const selectedScenarioId = ref('matching')
const scenario = computed(
  () => scenarios.find(({ id }) => id === selectedScenarioId.value) ?? scenarios[0],
)
const matchedItems = computed(() => order.items.filter(({ status }) => status === 'matched'))
const pendingItems = computed(() => order.items.filter(({ status }) => status === 'pending'))
const calculatedTotalKopecks = computed(() =>
  matchedItems.value.reduce((sum, item) => sum + item.lineTotalKopecks, 0),
)
const totalMatches = computed(() => calculatedTotalKopecks.value === order.totalKopecks)
const progress = computed(() =>
  scenario.value.complete ? 1 : scenario.value.stage / (steps.length - 1),
)

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

function formatMoney(kopecks) {
  return typeof kopecks === 'number' ? currency.format(kopecks / 100) : '—'
}

onMounted(() => {
  document.title = `Заявка №${order.number} — Кабинет покупателя`
})
</script>

<template>
  <div class="buyer-app">
    <header class="buyer-header">
      <a class="buyer-brand" href="/buyer-cabinet/" aria-label="Кабинет покупателя">
        <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>Кабинет покупателя</span>
      </a>
      <div class="header-meta">
        <span class="training-label"><span></span> Учебные данные</span>
        <a href="/">Портфолио</a>
      </div>
    </header>

    <main class="buyer-shell">
      <div class="page-intro">
        <div>
          <a class="back-link" href="/">← На главную</a>
          <p class="eyebrow">Заявка покупателя</p>
          <h1>№ {{ order.number }}</h1>
          <p class="buyer-name">{{ order.payer.name }}</p>
        </div>
        <div class="intro-status" aria-live="polite">
          <span class="status-dot"></span>
          <span>{{ scenario.title }}</span>
        </div>
      </div>

      <section class="process-panel" aria-labelledby="process-title">
        <div class="section-topline">
          <div>
            <p class="eyebrow">Обработка заявки</p>
            <h2 id="process-title">Что происходит</h2>
          </div>
          <p class="process-description" aria-live="polite">{{ scenario.description }}</p>
        </div>
        <div class="process-track" :style="{ '--progress': progress }">
          <ol class="process-steps">
            <li
              v-for="(step, index) in steps"
              :key="step"
              :class="{
                'step-done': index < scenario.stage || scenario.complete,
                'step-current': index === scenario.stage && !scenario.complete,
              }"
            >
              <span class="step-marker" aria-hidden="true">
                <span v-if="index < scenario.stage || scenario.complete">✓</span>
                <span v-else>{{ index + 1 }}</span>
              </span>
              <span>{{ step }}</span>
            </li>
          </ol>
        </div>
        <div class="demo-control">
          <label for="demo-state">Демонстрационное состояние</label>
          <select id="demo-state" v-model="selectedScenarioId">
            <option v-for="state in scenarios" :key="state.id" :value="state.id">
              {{ state.name }}
            </option>
          </select>
          <span>Переключение показывает сценарий интерфейса и не меняет данные заявки.</span>
        </div>
      </section>

      <div class="order-layout">
        <aside class="buyer-aside" aria-label="Итог, оплата и реквизиты">
          <section class="total-panel" aria-labelledby="total-title">
            <p class="eyebrow">Итог по подобранным позициям</p>
            <h2 id="total-title">{{ formatMoney(calculatedTotalKopecks) }}</h2>
            <p class="total-caption">
              {{ matchedItems.length }} из {{ order.totalCount }} позиций включены
            </p>
            <div class="total-warning">
              Итог предварительный: сумма изменится, когда подберём последнюю позицию.
            </div>
            <a class="invoice-link" :href="order.invoice.url" :download="order.invoice.filename">
              <span class="invoice-icon" aria-hidden="true">↓</span>
              <span>
                <strong>Скачать счёт PDF</strong>
                <small>{{ order.invoice.number }} · учебный документ</small>
              </span>
            </a>
            <p class="invoice-warning">Не для оплаты. Реквизиты и документ вымышленные.</p>
          </section>

          <section class="payment-panel" aria-labelledby="payment-title">
            <div>
              <p class="eyebrow">Отдельно от обработки</p>
              <h2 id="payment-title">Оплата</h2>
            </div>
            <span class="payment-badge" :class="`payment-${scenario.paymentTone}`">
              {{ scenario.payment }}
            </span>
            <p v-if="scenario.paymentTone === 'unpaid'">
              Счёт подготовлен по подобранным позициям. Факт оплаты в прототипе не отправляется.
            </p>
            <p v-else>
              Состояние оплаты переключено для демонстрации; платёж не выполнялся.
            </p>
          </section>

          <section class="next-panel" aria-labelledby="next-title" aria-live="polite">
            <p class="eyebrow">Следующий шаг</p>
            <h2 id="next-title">Что делать дальше</h2>
            <p>{{ scenario.next }}</p>
          </section>

          <section class="buyer-details" aria-labelledby="buyer-title">
            <p class="eyebrow">Плательщик</p>
            <h2 id="buyer-title">{{ order.payer.name }}</h2>
            <dl>
              <div><dt>ИНН</dt><dd>{{ order.payer.inn }}</dd></div>
              <div><dt>КПП</dt><dd>{{ order.payer.kpp }}</dd></div>
              <div><dt>Адрес</dt><dd>{{ order.payer.address }}</dd></div>
              <div><dt>Почта</dt><dd>{{ order.payer.email }}</dd></div>
            </dl>
            <p class="fictitious-note">Учебные реквизиты. Не для реальных платежей.</p>
          </section>
        </aside>

        <section class="positions-panel" aria-labelledby="positions-title">
          <div class="positions-heading">
            <div>
              <p class="eyebrow">Состав заявки</p>
              <h2 id="positions-title">Товарные позиции</h2>
            </div>
            <span class="position-count">{{ matchedItems.length }} / {{ order.totalCount }} подобрано</span>
          </div>

          <div class="positions-labels" aria-hidden="true">
            <span>Запрошено → подобрано</span>
            <span>Кол-во</span>
            <span>Цена</span>
            <span>Сумма</span>
          </div>

          <ol class="position-list">
            <li v-for="item in order.items" :key="item.id">
              <article
                class="position-row"
                :class="{ 'position-pending': item.status === 'pending' }"
              >
                <div class="position-names">
                  <span class="position-number">{{ String(item.id).padStart(2, '0') }}</span>
                  <div class="name-pair">
                    <div class="product-name">
                      <span class="field-label">В вашей заявке</span>
                      <strong>{{ item.clientName }}</strong>
                    </div>
                    <span class="match-arrow" aria-hidden="true">→</span>
                    <div class="product-name supplier-name">
                      <span class="field-label">Товар поставщика</span>
                      <strong v-if="item.supplierName">{{ item.supplierName }}</strong>
                      <span v-else class="pending-label">Подбор продолжается</span>
                      <small v-if="item.supplierSku">Код {{ item.supplierSku }}</small>
                    </div>
                  </div>
                </div>
                <div class="position-value">
                  <span class="field-label">Количество</span>
                  <strong>{{ item.quantity }} {{ item.unit }}</strong>
                </div>
                <div class="position-value">
                  <span class="field-label">Цена за ед.</span>
                  <strong>{{ formatMoney(item.unitPriceKopecks) }}</strong>
                </div>
                <div class="position-value line-total">
                  <span class="field-label">Сумма</span>
                  <strong>{{ formatMoney(item.lineTotalKopecks) }}</strong>
                  <small v-if="item.shippingEta">{{ item.shippingEta }}</small>
                  <small v-else>Срок сообщим после подбора</small>
                </div>
              </article>
            </li>
          </ol>

          <div v-if="pendingItems.length" class="pending-summary">
            <span class="pending-symbol" aria-hidden="true">…</span>
            <p>
              <strong>{{ pendingItems.length }} позиция ожидает подбора.</strong>
              Она не включена в счёт и итоговую сумму; цена и срок станут известны позже.
            </p>
          </div>
          <p v-if="!totalMatches" class="data-warning" role="alert">
            Сумма строк не совпадает с учебным итогом из данных заявки.
          </p>
        </section>
      </div>

      <footer class="buyer-footer">
        <span>Прототип кабинета покупателя</span>
        <span>Демо-данные · никаких платежей не выполняется</span>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.buyer-app {
  --buyer-paper: #f0f2ed;
  --buyer-white: #fff;
  --buyer-ink: #202720;
  --buyer-muted: #68716a;
  --buyer-line: #d7ddd5;
  --buyer-green: #315d45;
  --buyer-green-soft: #e6eee8;
  --buyer-amber: #946027;
  --buyer-amber-soft: #f4eddf;

  min-height: 100vh;
  background: var(--buyer-paper);
  color: var(--buyer-ink);
  font-family: Arial, 'Helvetica Neue', sans-serif;
  font-size: 15px;
  line-height: 1.5;
}

.buyer-app *,
.buyer-app *::before,
.buyer-app *::after {
  box-sizing: border-box;
}

.buyer-app a {
  color: inherit;
}

.buyer-app a:focus-visible,
.buyer-app select:focus-visible {
  outline: 2px solid var(--buyer-green);
  outline-offset: 3px;
}

.buyer-header {
  display: flex;
  min-height: 68px;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 max(calc((100vw - 1200px) / 2), 1.5rem);
  border-bottom: 1px solid var(--buyer-line);
  background: var(--buyer-white);
}

.buyer-brand,
.header-meta,
.training-label {
  display: inline-flex;
  align-items: center;
}

.buyer-brand {
  gap: 0.75rem;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 25px;
  height: 25px;
  grid-template-columns: repeat(3, 1fr);
  align-items: end;
  gap: 2px;
  padding: 4px;
  background: var(--buyer-green);
}

.brand-mark i {
  height: 55%;
  background: white;
}

.brand-mark i:nth-child(2) {
  height: 100%;
}

.brand-mark i:nth-child(3) {
  height: 75%;
}

.header-meta {
  gap: 1.25rem;
  color: var(--buyer-muted);
  font-size: 0.8rem;
}

.header-meta a {
  text-underline-offset: 3px;
}

.training-label {
  gap: 0.45rem;
  color: var(--buyer-green);
  font-weight: 700;
}

.training-label span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #54835f;
}

.buyer-shell {
  width: min(100% - 3rem, 1200px);
  margin-inline: auto;
}

.page-intro {
  display: flex;
  min-height: 210px;
  align-items: end;
  justify-content: space-between;
  gap: 2rem;
  padding-block: 2.5rem 1.75rem;
}

.back-link {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: var(--buyer-muted) !important;
  font-size: 0.8rem;
  text-decoration: none;
}

.back-link:hover {
  color: var(--buyer-green) !important;
}

.eyebrow {
  margin: 0 0 0.45rem;
  color: var(--buyer-muted);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.page-intro h1 {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 3.2rem);
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 1;
}

.buyer-name {
  margin: 0.75rem 0 0;
  color: var(--buyer-muted);
}

.intro-status {
  display: flex;
  max-width: 22rem;
  align-items: center;
  gap: 0.7rem;
  padding: 0.8rem 1rem;
  border: 1px solid #c8d6ca;
  background: var(--buyer-green-soft);
  color: var(--buyer-green);
  font-size: 0.85rem;
  font-weight: 700;
}

.status-dot {
  width: 8px;
  height: 8px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--buyer-green);
}

.process-panel {
  padding: 1.5rem 1.75rem 1.25rem;
  border: 1px solid var(--buyer-line);
  background: var(--buyer-white);
}

.section-topline {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 2rem;
}

.section-topline h2,
.positions-heading h2,
.payment-panel h2,
.next-panel h2,
.buyer-details h2 {
  margin: 0;
  font-size: 1.2rem;
  letter-spacing: -0.025em;
}

.process-description {
  max-width: 31rem;
  margin: 0;
  color: var(--buyer-muted);
  font-size: 0.88rem;
  text-align: right;
}

.process-track {
  position: relative;
  margin: 1.8rem 0 1.25rem;
}

.process-track::before,
.process-track::after {
  position: absolute;
  top: 12px;
  left: 12px;
  height: 2px;
  content: '';
}

.process-track::before {
  right: 12px;
  background: var(--buyer-line);
}

.process-track::after {
  right: 12px;
  transform: scaleX(var(--progress));
  transform-origin: left center;
  background: var(--buyer-green);
}

.process-steps {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.process-steps li {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  color: #788078;
  font-size: 0.75rem;
}

.process-steps li:last-child {
  align-items: flex-end;
  text-align: right;
}

.step-marker {
  display: grid;
  width: 25px;
  height: 25px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--buyer-line);
  border-radius: 50%;
  background: var(--buyer-white);
  color: var(--buyer-muted);
  font-size: 0.68rem;
  font-weight: 700;
}

.step-done,
.step-current {
  color: var(--buyer-green) !important;
  font-weight: 700;
}

.step-done .step-marker,
.step-current .step-marker {
  border-color: var(--buyer-green);
  background: var(--buyer-green);
  color: white;
}

.demo-control {
  display: grid;
  grid-template-columns: auto minmax(190px, 250px) minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid var(--buyer-line);
  color: var(--buyer-muted);
  font-size: 0.76rem;
}

.demo-control label {
  color: var(--buyer-ink);
  font-weight: 700;
}

.demo-control select {
  min-height: 38px;
  padding: 0.45rem 2rem 0.45rem 0.65rem;
  border: 1px solid var(--buyer-line);
  border-radius: 2px;
  background: var(--buyer-white);
  color: var(--buyer-ink);
  font: inherit;
}

.order-layout {
  display: grid;
  grid-template-columns: minmax(260px, 0.78fr) minmax(0, 1.75fr);
  align-items: start;
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.buyer-aside {
  display: grid;
  gap: 1rem;
}

.total-panel,
.payment-panel,
.next-panel,
.buyer-details,
.positions-panel {
  border: 1px solid var(--buyer-line);
  background: var(--buyer-white);
}

.total-panel {
  padding: 1.4rem;
  border-top: 3px solid var(--buyer-green);
}

.total-panel h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 2.7rem);
  letter-spacing: -0.06em;
  line-height: 1.1;
}

.total-caption {
  margin: 0.4rem 0 1rem;
  color: var(--buyer-muted);
  font-size: 0.8rem;
}

.total-warning {
  padding: 0.75rem;
  border-left: 2px solid #bf8a43;
  background: var(--buyer-amber-soft);
  color: #70502a;
  font-size: 0.78rem;
}

.invoice-link {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: 1rem;
  padding: 0.85rem;
  background: var(--buyer-green);
  color: white !important;
  text-decoration: none;
  transition: background-color 140ms ease;
}

.invoice-link:hover {
  background: #244835;
}

.invoice-icon {
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 45%);
  font-size: 1.15rem;
}

.invoice-link strong,
.invoice-link small {
  display: block;
}

.invoice-link strong {
  font-size: 0.84rem;
}

.invoice-link small {
  margin-top: 0.15rem;
  color: #dce7df;
  font-size: 0.68rem;
}

.invoice-warning {
  margin: 0.65rem 0 0;
  color: var(--buyer-muted);
  font-size: 0.7rem;
}

.payment-panel,
.next-panel,
.buyer-details {
  padding: 1.15rem 1.25rem;
}

.payment-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 0.5rem;
}

.payment-panel > div {
  grid-column: 1 / -1;
}

.payment-badge {
  grid-column: 1 / -1;
  justify-self: start;
  padding: 0.25rem 0.55rem;
  border: 1px solid #d5d9d4;
  background: #f1f3f0;
  color: #505a52;
  font-size: 0.72rem;
  font-weight: 700;
}

.payment-paid {
  border-color: #c8d6ca;
  background: var(--buyer-green-soft);
  color: var(--buyer-green);
}

.payment-panel p,
.next-panel > p:last-child {
  margin: 0.35rem 0 0;
  color: var(--buyer-muted);
  font-size: 0.78rem;
}

.buyer-details h2 {
  font-size: 1rem;
}

.buyer-details dl {
  display: grid;
  gap: 0.55rem;
  margin: 1rem 0 0;
}

.buyer-details dl div {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 0.5rem;
  font-size: 0.76rem;
}

.buyer-details dt {
  color: var(--buyer-muted);
}

.buyer-details dd {
  overflow-wrap: anywhere;
  margin: 0;
}

.fictitious-note {
  margin: 0.9rem 0 0;
  padding-top: 0.7rem;
  border-top: 1px solid var(--buyer-line);
  color: var(--buyer-muted);
  font-size: 0.68rem;
}

.positions-panel {
  min-width: 0;
  padding: 1.4rem 1.5rem 1.25rem;
}

.positions-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1rem;
}

.positions-heading h2 {
  font-size: 1.4rem;
}

.position-count {
  padding: 0.25rem 0.5rem;
  background: var(--buyer-green-soft);
  color: var(--buyer-green);
  font-size: 0.68rem;
  font-weight: 700;
  white-space: nowrap;
}

.positions-labels,
.position-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 70px 90px 105px;
  gap: 0.65rem;
}

.positions-labels {
  padding: 0.65rem 0;
  border-block: 1px solid var(--buyer-line);
  color: var(--buyer-muted);
  font-size: 0.66rem;
}

.positions-labels span:not(:first-child) {
  text-align: right;
}

.position-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.position-row {
  align-items: start;
  padding: 1rem 0;
  border-bottom: 1px solid var(--buyer-line);
}

.position-pending {
  margin-inline: -0.75rem;
  padding-inline: 0.75rem;
  background: #fbf8f1;
}

.position-names {
  display: flex;
  min-width: 0;
  gap: 0.7rem;
}

.position-number {
  padding-top: 0.12rem;
  color: #8a938b;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 0.7rem;
}

.name-pair {
  display: grid;
  min-width: 0;
  gap: 0.55rem;
}

.product-name {
  min-width: 0;
}

.field-label {
  display: block;
  margin-bottom: 0.18rem;
  color: var(--buyer-muted);
  font-size: 0.62rem;
}

.product-name strong {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.supplier-name strong {
  color: var(--buyer-green);
}

.supplier-name small,
.line-total small {
  display: block;
  margin-top: 0.2rem;
  color: var(--buyer-muted);
  font-size: 0.62rem;
  line-height: 1.35;
}

.match-arrow {
  display: none;
}

.pending-label {
  display: inline-block;
  padding: 0.12rem 0.35rem;
  background: var(--buyer-amber-soft);
  color: var(--buyer-amber);
  font-size: 0.72rem;
  font-weight: 700;
}

.position-value {
  padding-top: 0.15rem;
  text-align: right;
}

.position-value strong {
  font-size: 0.76rem;
  font-weight: 600;
  white-space: nowrap;
}

.line-total strong {
  font-weight: 700;
}

.pending-summary {
  display: flex;
  align-items: start;
  gap: 0.7rem;
  margin-top: 1rem;
  padding: 0.85rem;
  border: 1px solid #e6d9c2;
  background: var(--buyer-amber-soft);
  color: #70502a;
}

.pending-symbol {
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.2;
}

.pending-summary p {
  margin: 0;
  font-size: 0.76rem;
}

.pending-summary strong {
  display: block;
}

.data-warning {
  color: #a42626;
  font-size: 0.8rem;
}

.buyer-footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.5rem;
  padding: 1.1rem 0 2rem;
  border-top: 1px solid var(--buyer-line);
  color: var(--buyer-muted);
  font-size: 0.7rem;
}

@media (max-width: 900px) {
  .order-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .buyer-aside {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }

  .total-panel,
  .buyer-details {
    grid-row: span 2;
  }
}

@media (max-width: 680px) {
  .buyer-header {
    min-height: 60px;
    padding-inline: 1rem;
  }

  .buyer-brand {
    gap: 0.5rem;
    font-size: 0.8rem;
  }

  .header-meta {
    gap: 0.65rem;
    font-size: 0.68rem;
  }

  .training-label {
    max-width: 90px;
    line-height: 1.2;
  }

  .buyer-shell {
    width: min(100% - 2rem, 1200px);
  }

  .page-intro {
    min-height: 0;
    align-items: start;
    flex-direction: column;
    gap: 1rem;
    padding-block: 1.5rem;
  }

  .back-link {
    margin-bottom: 1rem;
  }

  .intro-status {
    max-width: none;
    align-self: stretch;
  }

  .process-panel {
    padding: 1.1rem;
  }

  .section-topline {
    align-items: start;
    flex-direction: column;
    gap: 0.5rem;
  }

  .process-description {
    text-align: left;
  }

  .process-track {
    margin-block: 1.25rem;
  }

  .process-track::before,
  .process-track::after {
    display: none;
  }

  .process-steps {
    grid-template-columns: 1fr;
    gap: 0.65rem;
  }

  .process-steps li {
    min-height: 28px;
  }

  .demo-control {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.4rem;
  }

  .demo-control select {
    width: 100%;
  }

  .order-layout {
    gap: 0.85rem;
    margin-top: 0.85rem;
  }

  .buyer-aside {
    grid-template-columns: minmax(0, 1fr);
  }

  .total-panel,
  .buyer-details {
    grid-row: auto;
  }

  .positions-panel {
    padding: 1.1rem 0.9rem;
  }

  .positions-heading {
    align-items: start;
    flex-direction: column;
  }

  .positions-heading h2 {
    font-size: 1.25rem;
  }

  .positions-labels {
    display: none;
  }

  .position-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem 0.5rem;
    padding: 0.9rem 0;
  }

  .position-names {
    grid-column: 1 / -1;
  }

  .name-pair {
    gap: 0.45rem;
  }

  .product-name strong {
    font-size: 0.8rem;
  }

  .match-arrow {
    display: inline;
    color: #89938b;
    font-size: 0.72rem;
    line-height: 0.8;
  }

  .position-value {
    text-align: left;
  }

  .position-value strong {
    white-space: normal;
  }

  .line-total {
    text-align: right;
  }

  .position-pending {
    margin-inline: -0.45rem;
    padding-inline: 0.45rem;
  }

  .buyer-footer {
    flex-direction: column;
    gap: 0.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .invoice-link {
    transition: none;
  }
}
</style>
