<script setup lang="ts">
defineProps<{
  text: string;
  disabled?: boolean;
}>();
const emits = defineEmits<{
  reload: [void]
}>();
const onButtonClick = () => {
  console.log('ButtonReload -> onButtonClick');
  emits('reload');
};
</script>
<template>
  <div style="margin: 1rem 0;">
    <button @click="onButtonClick" :disabled="disabled">
      Reload {{ text }}
    </button>
  </div>
</template>
