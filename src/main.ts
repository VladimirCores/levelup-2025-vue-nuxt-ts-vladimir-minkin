import './assets/main.css';
import '@unocss/reset/tailwind.css';
import 'uno.css';

import { createApp } from 'vue';

import App from './App.vue';
import router from './router';

import {
  todosServerService,
} from '@/mvc/controller/services';

todosServerService.setup(import.meta.env.VITE_API_BASE_URL);

const app = createApp(App);

// const browserLog = console.log;

// console.log = (...args) => {
//   if (import.meta.env.DEV)
//     browserLog(JSON.stringify(args));
// };

console.log('> main -> initialization:', {
  BASE_URL: import.meta.env.VITE_API_BASE_URL,
});
app.use(router);
app.mount('#app');
