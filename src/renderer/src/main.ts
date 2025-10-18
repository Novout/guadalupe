import './assets/main.css'
import 'virtual:uno.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { PubsubPlugin as createPubsub } from 'vue-pubsub'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia()).use(createPubsub()).mount('#app')
