<script setup>
defineProps({
  about: { type: Object, required: true },
})

const timeline = [
  {
    period: 'АПРЕЛЬ 2026',
    name: 'URL Shortener',
    detail: 'Сокращение ссылок и аналитика переходов',
  },
  {
    period: 'МАЙ 2026',
    name: 'WebSocket Chat',
    detail: 'Комнаты и обмен сообщениями в реальном времени',
  },
  {
    period: 'ОКТЯБРЬ 2026',
    name: 'Live Quiz',
    detail: 'Игровые комнаты, таймеры и табло',
  },
  {
    period: 'НОЯБРЬ 2026',
    name: 'Kanban / Cases',
    detail: 'Командные доски и обновление состояния по WebSocket',
  },
]
</script>

<template>
  <section id="about" class="section about-section">
    <div class="container">
      <p class="section-label">Подход</p>
      <h2 class="section-heading">О себе и опыт</h2>

      <div class="about-grid">
        <div class="about-copy">
          <p>
            Мой основной инструмент — Go. Собираю backend-приложения целиком:
            серверную логику, API, хранение данных и понятный пользовательский сценарий.
          </p>
          <p>
            В проектах уделяю внимание границам API, корректной обработке ошибок
            и тому, как система ведёт себя при одновременной работе пользователей.
          </p>

          <div class="stack">
            <h3>Рабочий стек</h3>
            <ul>
              <li v-for="skill in about.skills" :key="skill.name">{{ skill.name }}</li>
            </ul>
          </div>
        </div>

        <div class="timeline">
          <h3 class="timeline-title">Проектная практика</h3>
          <ol>
            <li v-for="item in timeline" :key="item.name" class="timeline-item">
              <time class="timeline-period mono">{{ item.period }}</time>
              <div>
                <h4>{{ item.name }}</h4>
                <p>{{ item.detail }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-label {
  margin: 0 0 1rem;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.72rem;
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(3rem, 9vw, 9rem);
  margin-top: 3.5rem;
}

.about-copy > p {
  max-width: 33rem;
  margin: 0 0 1.1rem;
  color: var(--quiet);
  line-height: 1.8;
}

.stack {
  margin-top: 3rem;
}

.stack h3,
.timeline-title {
  margin: 0 0 1.1rem;
  font-size: 0.78rem;
  font-weight: 600;
}

.stack ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1rem;
  margin: 0;
  padding: 0;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.67rem;
  list-style: none;
}

.timeline ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline-item {
  display: grid;
  grid-template-columns: 125px minmax(0, 1fr);
  gap: 1rem;
  padding-block: 1.1rem;
  border-top: 1px solid var(--rule);
}

.timeline-item:last-child {
  border-bottom: 1px solid var(--rule);
}

.timeline-period {
  padding-top: 0.25rem;
  color: var(--quiet);
  font-size: 0.62rem;
}

.timeline-item h4 {
  margin: 0;
  font-family: var(--serif);
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.15;
}

.timeline-item p {
  margin: 0.35rem 0 0;
  color: var(--quiet);
  font-size: 0.8rem;
}

@media (max-width: 800px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
    margin-top: 2rem;
  }
}

@media (max-width: 480px) {
  .timeline-item {
    grid-template-columns: 95px minmax(0, 1fr);
    gap: 0.75rem;
  }

  .timeline-period {
    font-size: 0.56rem;
  }
}
</style>
