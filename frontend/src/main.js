import { createApp } from 'vue'
import App from './App.vue'
import BuyerCabinet from './components/BuyerCabinet.vue'
import './styles/main.css'

const app = window.location.pathname.startsWith('/buyer-cabinet')
  ? BuyerCabinet
  : App

createApp(app).mount('#app')
