<script setup lang="ts">
defineProps<{
  text: string;
}>();
</script>
<template>
  <span class="badge badge-outline">
     {{ text }}
  </span>
</template>
