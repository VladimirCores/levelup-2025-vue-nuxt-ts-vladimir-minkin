<script setup lang="ts">
const model = defineModel<boolean>();
</script>

<template>
  <label>
    <input v-model="model" type="checkbox">
    Use Mobile Layout: {{ model }}
  </label>
</template>
