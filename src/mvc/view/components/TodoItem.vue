<script setup lang="ts">
import type { TodoVO } from '@/mvc/model';
import TodoStatus from './TodoStatus.vue';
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
const isEditingVisible = computed(() => !(props.item.isSelected && props.isEditing));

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
  <component
    :is="isReadOnly ? 'div' : 'li'"
    @click.stop
    @change.stop
    class="
      flex flex-row
      items-center
      justify-between
    "
    :class="isReadOnly ? '' : 'list-row'"
  >
    <span v-if="isReadOnly">№{{ index + 1 }}:</span>
    <div class="flex flex-row items-center gap-2">
      <input
        :disabled="isReadOnly || isComponentDisabled"
        @change="onCompleteChange"
        type="checkbox"
        class="checkbox"
        :checked="item.isCompleted"
      />
      <TodoStatus v-if="item.isDeleting" text="deleting" class="badge-error"/>
      <TodoStatus v-else-if="item.isUpdating" text="updating" class="badge-info"/>
    </div>
    <div class="text-xl flex-1 text-left" data-testid="todo-item-text">
      <span v-if="isReadOnly || isComponentDisabled">
        {{ item.text }}
      </span>
      <RouterLink v-else :to="`/${item.id}`">
        {{ item.text }}
      </RouterLink>
    </div>
    <div
      v-if="!isReadOnly"
      class="flex flex-row items-center justify-end gap-2"
    >
      <template
        v-for="btn in [
          {
            visible: true,
            handler: onDeleteButtonClick,
            color: 'btn-error',
            label: 'delete',
            disabled: isEditing || isComponentDisabled
          },
          {
            visible: isEditingVisible,
            handler: onEditButtonClick,
            color: 'btn-info',
            label: 'edit',
            disabled: isEditing || isComponentDisabled
          },
          {
            visible: !isEditingVisible,
            handler: onCancelButtonClick,
            color: 'btn-warning',
            label: 'cancel',
            disabled: isComponentDisabled
          },
        ]"
        :key="btn.label"
      >
        <button
          v-if="btn.visible"
          :disabled="btn.disabled"
          @click="btn.handler"
          class="btn btn-xs"
          :class="btn.color"
        >
          {{ btn.label }}
        </button>
      </template>
    </div>
  </component>
</template>
