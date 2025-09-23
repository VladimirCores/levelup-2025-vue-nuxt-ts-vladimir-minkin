import { createRouter, createWebHistory } from 'vue-router';
import IndexPage from '@/mvc/view/pages/IndexPage.vue';

const routes = [
  { path: '/', component: IndexPage },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
