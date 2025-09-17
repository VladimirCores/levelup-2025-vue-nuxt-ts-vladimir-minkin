<script setup lang="ts">
import type { TodoVO } from '@/model';

export interface TodoItemCompleteEventData {
  index: number,
  completed: boolean
}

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
  complete: [TodoItemCompleteEventData],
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

const onCompleteChange = (event: Event) => {
  console.log('> TodoListItem -> onCompleteChange');
  const target = event.target as HTMLInputElement;
  const eventData: TodoItemCompleteEventData = {
    index: props.index,
    completed: target.checked,
  };
  emit('complete', eventData);
};

</script>

<template>
  <li @click.stop @change.stop>
    <input @change="onCompleteChange" type="checkbox" :checked="item.isCompleted">
    <span style="font-size: 16px;">
      {{ item.text }}
    </span>
    <button
      :disabled="isEditing"
      @click="onDeleteButtonClick"
    >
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
