<script setup lang="ts">
const todo = useNuxtData('post');
</script>
<template>
  <div class="flex flex-col">
    <div>{{ $route.params.id }}</div>
    <div>{{ todo }}</div>
  </div>
</template>
