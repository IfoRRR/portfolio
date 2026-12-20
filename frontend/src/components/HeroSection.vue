<script setup>
defineProps({
  about: { type: Object, required: true },
})
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-inner">
      <p class="hero-role">{{ about.title }}</p>
      <h1 class="hero-title">От API-контракта<br />до работающего сервиса.</h1>
      <p class="hero-description">
        Разрабатываю backend на Go: REST API, real-time приложения и интерфейсы,
        в которых сценарий пользователя остаётся понятным.
      </p>
      <a class="hero-link" href="#projects">Избранные проекты <span aria-hidden="true">↓</span></a>
    </div>
    <div class="container hero-foot">
      <span>Go · REST · WebSocket</span>
      <span>Портфолио {{ new Date().getFullYear() }}</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  min-height: min(760px, calc(100svh - 76px));
  flex-direction: column;
  justify-content: center;
  padding-block: 6rem 3rem;
}

.hero-inner {
  width: min(100% - 3rem, 1240px);
}

.hero-role {
  margin: 0 0 1.5rem;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.78rem;
}

.hero-title {
  max-width: 980px;
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(4rem, 9.6vw, 8.6rem);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 0.88;
}

.hero-description {
  max-width: 34rem;
  margin: 2rem 0 1.75rem;
  color: var(--quiet);
  font-size: clamp(1rem, 1.5vw, 1.15rem);
  line-height: 1.7;
}

.hero-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding-block: 0.25rem;
  border-bottom: 1px solid var(--ink);
  color: var(--ink);
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 180ms ease, border-color 180ms ease;
}

.hero-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.hero-foot {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 5rem;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.68rem;
}

@media (max-width: 700px) {
  .hero {
    min-height: min(680px, calc(100svh - 64px));
    padding-block: 5rem 2rem;
  }

  .hero-inner {
    width: min(100% - 2rem, 1240px);
  }

  .hero-title {
    font-size: clamp(3.5rem, 15vw, 6rem);
  }

  .hero-title br {
    display: none;
  }

  .hero-description {
    margin-top: 1.5rem;
  }

  .hero-foot {
    padding-top: 3rem;
    font-size: 0.6rem;
  }
}

@media (max-width: 390px) {
  .hero-foot {
    flex-direction: column;
    gap: 0.3rem;
  }
}
</style>
