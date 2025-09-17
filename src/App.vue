<script setup lang="ts">
import { ref, computed, useTemplateRef } from 'vue';

import InputWithEditing from '@/components/InputWithEditing.vue';

const APP_TITLE: string = 'CRUD: TODO List';

enum LOCAL_STORAGE_KEYS {
  TODOS = 'todos'
}

const DEFAULT_DELIMITER = ',';

const parseLocalStorageTodos = (
  input?: string | null,
  delimiter: string = DEFAULT_DELIMITER,
  fallbackValue: string[] = [],
): string[] => (input && input.length > 0) && input?.split(delimiter) || fallbackValue;

const todos = ref<string[]>(parseLocalStorageTodos(localStorage.getItem(LOCAL_STORAGE_KEYS.TODOS)));
const currentTodoText = ref('');
const todoEditingIndex = ref<number>();

const domInputWithEditing = useTemplateRef('input-with-editing');

const isEditingMode = ref<boolean>(false);
const isCurrentTodoTextEmpty = computed(() => currentTodoText.value === '');
const isCurrentEditingTodoChanged = computed(() => todoEditingIndex.value !== undefined && currentTodoText.value === getTodoTextByIndex(todoEditingIndex.value));

const isInputActionDisabled = computed(() => isEditingMode.value ? isCurrentEditingTodoChanged.value : isCurrentTodoTextEmpty.value);

console.log('App -> setup:', { todos: todos.value });

const disableEditingMode = () => {
  console.log('App -> disableEditing');
  todoEditingIndex.value = undefined;
  isEditingMode.value = false;
};

const saveTodosToLocalStorage = () => {
  console.log('App -> saveTodosToLocalStorage');
  const todosString = todos.value.join(DEFAULT_DELIMITER);
  localStorage.setItem(LOCAL_STORAGE_KEYS.TODOS, todosString);
};

const addCurrentTextToTodos = () => {
  console.log('App -> addCurrentTextToTodos');
  todos.value.push(currentTodoText.value);
};

const replaceTodoTextByIndex = (text: string, index: number) => {
  console.log('App -> replaceTodoTextByIndex:', index);
  todos.value[index] = text;
};

const clearTodoInputs = () => {
  console.log('App -> clearTodoInputs');
  currentTodoText.value = '';
  if (domInputWithEditing.value) {
    domInputWithEditing.value.resetInput();
  }
};

const getTodoTextByIndex = (index: number) => todos.value[index];

const deleteTodoItemByIndex = (index: number) => {
  console.log('App -> deleteTodoItemByIndex:', index);
  todos.value.splice(index, 1);
};

const createAndSaveTodo = () => {
  addCurrentTextToTodos();
  saveTodosToLocalStorage();
  clearTodoInputs();
};

const onTodoAdd = () => {
  console.log('App -> onTodoAddButtonClick:', currentTodoText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('App -> onTodoEditButtonClick:', currentTodoText.value);
  if (todoEditingIndex.value === undefined) return;
  replaceTodoTextByIndex(currentTodoText.value, todoEditingIndex.value);
  saveTodosToLocalStorage();
  disableEditingMode();
  clearTodoInputs();
};

const onTodoEditCancelButtonClick = () => {
  console.log('App -> onTodoEditCancelButtonClick');
  disableEditingMode();
  clearTodoInputs();
};

const onTodoDeleteButtonClick = (index: number) => {
  console.log('App -> onTodoDeleteButtonClick:', index);
  const todoText = getTodoTextByIndex(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todoText}?`)) {
    deleteTodoItemByIndex(index);
    saveTodosToLocalStorage();
  }
};

const onTodoEditButtonClick = (index: number) => {
  console.log('App -> onTodoEditButtonClick:', index);
  const todoText = getTodoTextByIndex(index);
  if (domInputWithEditing.value) {
    domInputWithEditing.value.resetInput(todoText);
  }
  currentTodoText.value = todoText;
  todoEditingIndex.value = index;
  isEditingMode.value = true;
};

</script>
<template>
  <header style="padding: 0.5rem; font-size: 8px;">
    {{ APP_TITLE }}
  </header>
  <main>
    <InputWithEditing
      ref="input-with-editing"
      :is-editing="isEditingMode"
      :is-disabled="isInputActionDisabled"
      @add="onTodoAdd"
      @confirm="onTodoEditConfirm"
      v-model="currentTodoText"
    />
    <ol>
      <li
        v-for="(item, index) in todos"
        :key="index"
      >
        <span style="font-size: 16px;">
          {{ item }}
        </span>
        <button :disabled="isEditingMode" @click="() => onTodoDeleteButtonClick(index)">delete</button>
        <button
          v-if="!(isEditingMode && index === todoEditingIndex)"
          @click="() => onTodoEditButtonClick(index)"
        >
          edit
        </button>
        <button
          v-else
          :data-index="index"
          @click="onTodoEditCancelButtonClick"
        >
          cancel
        </button>
      </li>
    </ol>
  </main>
</template>
