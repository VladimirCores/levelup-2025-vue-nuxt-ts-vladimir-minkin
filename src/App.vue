<script setup lang="ts">

import { useRoute } from 'vue-router';

const route = useRoute();

console.log('App -> setup');
</script>
<template>
  <header style="padding: 0.5rem;">
    <h4 style="margin: 0;">
      {{ route.meta.title }}
    </h4>
  </header>
  <main>
    <RouterView />
  </main>
</template>
