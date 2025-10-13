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
    <button
      @click="onButtonClick"
      :disabled="disabled"
      class="btn btn-sm btn-soft btn-primary"
    >
      Reload {{ text }}
    </button>
</template>
