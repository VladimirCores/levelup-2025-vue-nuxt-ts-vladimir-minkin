<script setup lang="ts">

const APP_TITLE: string = 'CRUD: TODO List';

console.log('App -> setup');
</script>
<template>
  <header style="padding: 0.5rem; font-size: 8px;">
    {{ APP_TITLE }}
  </header>
  <main>
    <RouterView />
  </main>
</template>
