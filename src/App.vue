<script setup lang="ts">

import { useRoute } from 'vue-router';

const route = useRoute();

console.log('App -> setup');
</script>
<template>
  <header class="p-1">
    <h4 data-testid="header-title">
      {{ route.meta.title }}
    </h4>
  </header>
  <main>
    <RouterView />
  </main>
</template>
