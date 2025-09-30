<script setup lang="ts">
import type { TodoVO } from '@/mvc/model';
import { computed } from 'vue';

export interface TodoItemCompleteEventData {
  index: number,
  completed: boolean
}

const props = defineProps<{
  item: TodoVO;
  index: number;
  isEditing?: boolean;
  isReadOnly?: boolean;
}>();

const emit = defineEmits<{
  delete: [number],
  edit: [number],
  cancel: [],
  complete: [TodoItemCompleteEventData],
}>();

const isComponentDisabled = computed(() => props.item.isDeleting || props.item.isUpdating);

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
  <component :is="isReadOnly ? 'div' : 'li'" @click.stop @change.stop>
    <span v-if="isReadOnly">№{{ index + 1 }}:</span>
    <input
      :disabled="isReadOnly || isComponentDisabled"
      @change="onCompleteChange"
      type="checkbox"
      :checked="item.isCompleted"
    />
    <span style="font-size: 16px;">
      <span v-if="isReadOnly || isComponentDisabled">
        {{ item.text }}
      </span>
      <RouterLink v-else :to="`/${item.id}`">
        {{ item.text }}
      </RouterLink>
    </span>
    <span v-if="!isReadOnly">
      <button
        :disabled="isEditing || isComponentDisabled"
        @click="onDeleteButtonClick"
      >
        delete
      </button>
      <button
        :disabled="isEditing || isComponentDisabled"
        v-if="!(item.isSelected && isEditing)"
        @click="onEditButtonClick"
      >
        edit
      </button>
      <button
        v-else
        :disabled="isComponentDisabled"
        @click="onCancelButtonClick"
      >
        cancel
      </button>
    </span>
    <span v-if="item.isDeleting" style="font-size: 8px; color: red;">
      deleting...
    </span>
    <span v-else-if="item.isUpdating" style="font-size: 8px; color: green;">
      updating...
    </span>
  </component>
</template>
