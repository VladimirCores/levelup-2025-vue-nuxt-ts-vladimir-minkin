<script setup lang="ts">
import { Icon } from '@iconify/vue';
withDefaults(defineProps<{
  size?: number;
  text?: string;
}>(), {
  size: 8,
});
</script>
<template>
  <Icon
    icon="svg-spinners:180-ring-with-bg"
    :style="{'font-size': `${size}px`}"
    data-testid="data-state-processing-icon"
  />
  <span v-if="text" style="font-size: 8px;">
    {{ text }}
  </span>
  <slot />
</template>
