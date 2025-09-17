<script setup lang="ts">
import type { TodoVO } from '@/model';

const props = defineProps<{
  item: TodoVO;
  index: number;
  isEditing: boolean;
  isSelected: boolean;
}>();

const emit = defineEmits<{
  delete: [number],
  edit: [number],
  cancel: [],
}>();

const onDeleteButtonClick = () => {
  console.log('> TodoListItem -> onDeleteButtonClick');
  emit('delete', props.index);
};

const onEditButtonClick = () => {
  console.log('> TodoListItem -> onEditButtonClick');
  emit('edit', props.index);
};

const onCancelButtonClick = () => {
  console.log('> TodoListItem -> onCancelButtonClick');
  emit('cancel');
};
</script>

<template>
  <li>
    <span style="font-size: 16px;">
      {{ item.text }}
    </span>
    <button
      :disabled="isEditing"
      @click="onDeleteButtonClick">
        delete
    </button>
    <button
      v-if="!(isSelected && isEditing)"
      @click="onEditButtonClick"
    >
      edit
    </button>
    <button
      v-else
      @click="onCancelButtonClick"
    >
      cancel
    </button>
  </li>
</template>
