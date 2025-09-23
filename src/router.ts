import { createRouter, createWebHistory } from 'vue-router';
import IndexPage from '@/mvc/view/pages/IndexPage.vue';
import TodoPage from '@/mvc/view/pages/TodoPage.vue';

const routes = [
  { path: '/', component: IndexPage },
  { path: '/:id', component: TodoPage },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
