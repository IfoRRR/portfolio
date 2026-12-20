<script setup>
import { api } from '../api/client.js'

defineProps({
  projects: { type: Array, required: true },
})

const emit = defineEmits(['stats-updated'])

const projectDefinitions = [
  {
    key: 'URL-SHORTENER',
    aliases: ['url-shortener'],
    year: '2026',
    period: 'АПРЕЛЬ',
    name: 'URL Shortener',
    description: 'Создание коротких ссылок, перенаправление и статистика переходов.',
    tags: ['Backend', 'Go', 'Vue', 'SQLite'],
    preview: '/previews/shortener.svg',
    demo: 'https://portfolio-gpt5-shortener-demo.onrender.com/',
    github: 'https://github.com/IfoRRR/URL-SHORTENER',
  },
  {
    key: 'WEB-socket',
    aliases: ['web-socket'],
    year: '2026',
    period: 'МАЙ',
    name: 'WebSocket Chat',
    description: 'Чат с комнатами, обменом сообщениями в реальном времени и историей.',
    tags: ['Backend', 'WebSocket', 'SQLite'],
    preview: '/previews/chat.svg',
    demo: 'https://portfolio-gpt5-chat-demo.onrender.com/',
    github: 'https://github.com/IfoRRR/WEB-socket',
  },
  {
    key: 'vk-quiz',
    aliases: ['quiz'],
    year: '2026',
    period: 'ОКТЯБРЬ',
    name: 'Live Quiz',
    description: 'Квиз с комнатами, таймером вопроса и общим табло.',
    tags: ['Backend', 'Realtime', 'WebSocket'],
    preview: '/previews/quiz.svg',
    demo: 'https://portfolio-gpt5-quiz-demo.onrender.com/',
    github: 'https://github.com/IfoRRR/vk-quiz',
  },
  {
    key: 'vk-kanban',
    aliases: ['kanban', 'cases'],
    year: '2026',
    period: 'НОЯБРЬ',
    name: 'Kanban / Cases',
    description: 'Командная доска с ролями, комментариями и обновлениями в реальном времени.',
    tags: ['Backend', 'Realtime', 'Go'],
    preview: '/previews/kanban.svg',
    demo: 'https://portfolio-gpt5-kanban-demo.onrender.com/board/',
    github: 'https://github.com/IfoRRR/vk-kanban',
  },
]

function findApiProject(definition, projects) {
  const names = [definition.key, ...definition.aliases]
  return projects.find((project) =>
    names.some((name) => project.name?.toLowerCase() === name.toLowerCase()),
  )
}

function trackClick(project, type) {
  api.trackClick(project.name, type).then(() => emit('stats-updated')).catch(() => {})
}
</script>

<template>
  <section id="projects" class="section projects-section">
    <div class="container">
      <div class="projects-heading">
        <div>
          <p class="section-label">Работы</p>
          <h2 class="section-heading">Избранные проекты</h2>
        </div>
        <p class="projects-count mono">Go / Vue / WebSocket</p>
      </div>

      <div class="project-list">
        <article
          v-for="definition in projectDefinitions"
          :key="definition.key"
          class="project-row"
        >
          <p class="project-date mono">
            <span>{{ definition.year }}</span>
            <span>{{ definition.period }}</span>
          </p>

          <div class="project-main">
            <h3 class="project-name">{{ definition.name }}</h3>
            <p class="project-description">{{ definition.description }}</p>
            <ul class="project-tags" :aria-label="`Технологии проекта ${definition.name}`">
              <li v-for="tag in definition.tags" :key="tag">{{ tag }}</li>
            </ul>
            <div class="project-links">
              <a
                :href="definition.demo"
                target="_blank"
                rel="noopener noreferrer"
                @click="trackClick(definition, 'demo')"
              >
                Демо
              </a>
              <a
                :href="findApiProject(definition, projects)?.url || definition.github"
                target="_blank"
                rel="noopener noreferrer"
                @click="trackClick(definition, 'project')"
              >
                GitHub
              </a>
            </div>
          </div>

          <figure class="project-preview">
            <img :src="definition.preview" :alt="`Иллюстрация проекта «${definition.name}»`" loading="lazy" />
          </figure>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 3rem;
}

.section-label {
  margin: 0 0 1rem;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.72rem;
}

.projects-count {
  margin: 0 0 0.35rem;
  color: var(--quiet);
  font-size: 0.68rem;
}

.project-row {
  position: relative;
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr) minmax(220px, 30%);
  align-items: center;
  column-gap: clamp(1.25rem, 3vw, 3rem);
  min-height: 190px;
  padding-block: 1.5rem;
  border-top: 1px solid var(--rule);
}

.project-row:last-child {
  border-bottom: 1px solid var(--rule);
}

.project-date {
  display: flex;
  flex-direction: column;
  align-self: start;
  gap: 0.3rem;
  margin: 0.35rem 0 0;
  color: var(--quiet);
  font-size: 0.64rem;
  line-height: 1.6;
}

.project-date span:first-child {
  color: var(--ink);
  font-size: 0.76rem;
}

.project-main {
  min-width: 0;
}

.project-name {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(1.8rem, 3vw, 2.7rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.05;
}

.project-description {
  max-width: 38rem;
  margin: 0.65rem 0 0.9rem;
  color: var(--quiet);
  font-size: 0.9rem;
  line-height: 1.6;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1rem;
  margin: 0;
  padding: 0;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.62rem;
  list-style: none;
}

.project-preview {
  width: 100%;
  margin: 0;
  border: 1px solid var(--rule);
  background: var(--paper-shade);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 220ms ease, transform 220ms ease;
}

.project-preview img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.project-row:hover .project-preview,
.project-row:focus-within .project-preview {
  opacity: 1;
  transform: translateY(0);
}

.project-links {
  display: flex;
  gap: 1rem;
  margin-top: 0.9rem;
  font-size: 0.76rem;
}

.project-links a {
  color: var(--quiet);
  text-decoration: none;
}

.project-links a:hover {
  color: var(--accent);
}

@media (max-width: 800px) {
  .project-row {
    grid-template-columns: 68px minmax(0, 1fr) 180px;
    column-gap: 1rem;
    min-height: 160px;
  }

  .project-preview {
    grid-column: 3;
    grid-row: 1;
  }
}

@media (max-width: 600px) {
  .projects-heading {
    display: block;
    margin-bottom: 2rem;
  }

  .projects-count {
    margin-top: 1rem;
  }

  .project-row {
    grid-template-columns: 58px minmax(0, 1fr);
    align-items: start;
    min-height: 0;
    padding-block: 1.35rem;
  }

  .project-date {
    font-size: 0.56rem;
  }

  .project-name {
    font-size: 2rem;
  }

  .project-description {
    font-size: 0.84rem;
  }

  .project-preview {
    display: block;
    grid-column: 2;
    width: min(100%, 320px);
    margin-top: 1.1rem;
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-preview {
    transition: none;
  }
}
</style>
