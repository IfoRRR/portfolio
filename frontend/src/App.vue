<script setup>
import { ref, onMounted } from 'vue'
import { api } from './api/client.js'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import NavBar from './components/NavBar.vue'

const about = ref(null)
const projects = ref([])
const loading = ref(true)
const error = ref(null)

async function loadData() {
  try {
    const [aboutData, projectsData] = await Promise.all([
      api.getAbout(),
      api.getProjects(),
    ])
    about.value = aboutData
    projects.value = projectsData
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <NavBar :name="about?.name" />

  <main v-if="loading" class="loading-screen">
    <p class="loader">Загружаю портфолио</p>
  </main>

  <main v-else-if="error" class="loading-screen">
    <p class="error-msg">Не удалось загрузить данные: {{ error }}</p>
    <p class="hint">Попробуйте обновить страницу чуть позже.</p>
  </main>

  <main v-else>
    <HeroSection :about="about" />
    <ProjectsSection :projects="projects" />
    <AboutSection :about="about" />
    <ContactSection :contact="about.contact" />
  </main>

  <footer class="footer">
    <div class="container">Артём Зайцев · Backend-разработка</div>
  </footer>
</template>
