<script setup lang="ts">
import { Icon } from '@iconify/vue';
withDefaults(defineProps<{
  size?: number;
}>(), {
  size: 8,
});
</script>
<template>
  <Icon
    icon="svg-spinners:180-ring-with-bg"
    :style="{'font-size': `${size}px`}"
  />
</template>
