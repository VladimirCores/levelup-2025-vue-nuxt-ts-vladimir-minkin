<script setup lang="ts">
defineProps<{
  errorText: string;
}>();
</script>
<template>
  <div>
    <p style="font-size: 8px;">
      Error: <span style="color: red;">{{ errorText }}</span>
    </p>
  </div>
</template>
