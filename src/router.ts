import { createRouter, createWebHistory } from 'vue-router';

import IndexPage from '@/mvc/view/pages/IndexPage.vue';

const routes = [
  { path: '/', meta: { title: 'List' }, component: IndexPage },
  { path: '/:id', meta: { title: 'Todo' }, component: () => import('@/mvc/view/pages/TodoPage.vue') },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
