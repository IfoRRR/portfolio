<script setup>
defineProps({
  name: { type: String, default: 'Артём Зайцев' },
})

const links = [
  { href: '#projects', label: 'Проекты' },
  { href: '#contact', label: 'Контакты' },
]
</script>

<template>
  <header class="site-header">
    <nav class="container nav" aria-label="Основная навигация">
      <a class="brand" href="#top">{{ name }}</a>
      <div class="nav-links">
        <a v-for="link in links" :key="link.href" :href="link.href">
          {{ link.label }}
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--paper);
  border-bottom: 1px solid var(--rule);
}

.nav {
  display: flex;
  min-height: 76px;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand,
.nav-links a {
  color: var(--ink);
  text-decoration: none;
}

.brand {
  font-size: 0.9rem;
  font-weight: 600;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(1.25rem, 4vw, 3.5rem);
}

.nav-links a {
  font-size: 0.86rem;
}

.nav-links a:hover,
.brand:hover {
  color: var(--accent);
}

@media (max-width: 480px) {
  .nav {
    min-height: 64px;
  }

  .brand {
    max-width: 11rem;
    font-size: 0.78rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .nav-links a {
    font-size: 0.78rem;
  }
}
</style>
