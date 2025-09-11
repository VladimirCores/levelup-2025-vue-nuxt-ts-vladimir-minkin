import './assets/main.css';

import { createApp } from 'vue';

import App from './App.vue';

const app = createApp(App);

console.log('> main -> initialization:', { BASE_URL: import.meta.env.VITE_API_BASE_URL });

app.mount('#app');
