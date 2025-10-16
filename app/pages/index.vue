<script setup lang="ts">
const counter = useCounter();
</script>
<template>
  <div class="flex flex-col items-start space-y-2">
    <span>Index Page {{ $route.query.id }}</span>
    <UButton color="warning" variant="subtle" @click="counter++">
      Count {{ counter }}
    </UButton>
  </div>
</template>
