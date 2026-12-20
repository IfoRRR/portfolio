<script setup>
defineProps({
  contact: { type: Object, required: true },
})

function telegramUrl(value) {
  return `https://t.me/${value.replace('@', '')}`
}
</script>

<template>
  <section id="contact" class="section contact-section">
    <div class="container">
      <p class="section-label">Связаться</p>
      <h2 class="section-heading">Контакты</h2>

      <div class="contact-list">
        <a class="contact-link" :href="`mailto:${contact.email}`">
          <span class="contact-label">Почта</span>
          <span>{{ contact.email }}</span>
        </a>
        <a class="contact-link" :href="telegramUrl(contact.telegram)" target="_blank" rel="noopener noreferrer">
          <span class="contact-label">Telegram</span>
          <span>{{ contact.telegram }}</span>
        </a>
        <a class="contact-link" :href="contact.github" target="_blank" rel="noopener noreferrer">
          <span class="contact-label">GitHub</span>
          <span>IfoRRR</span>
        </a>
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

.contact-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
  margin-top: 4rem;
}

.contact-link {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--rule);
  font-family: var(--serif);
  font-size: clamp(1.45rem, 3vw, 2.5rem);
  line-height: 1.1;
  overflow-wrap: anywhere;
  text-decoration: none;
}

.contact-label {
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.63rem;
}

@media (max-width: 700px) {
  .contact-list {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-top: 2.5rem;
  }

  .contact-link {
    font-size: clamp(1.7rem, 7vw, 2.4rem);
  }
}
</style>
