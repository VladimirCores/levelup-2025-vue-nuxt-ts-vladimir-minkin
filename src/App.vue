<script setup lang="ts">
import { ref, computed, useTemplateRef } from 'vue';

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
const domInput = useTemplateRef<HTMLInputElement>('todo-text-input');
const todoEditingIndex = ref<number>();

const isEditingMode = ref<boolean>(false);
const isCurrentTodoTextEmpty = computed(() => currentTodoText.value === '');
const isCurrentEditingTodoChanged = computed(() => todoEditingIndex.value !== undefined && currentTodoText.value === getTodoTextByIndex(todoEditingIndex.value));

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
  if (domInput.value) {
    domInput.value.value = '';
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

const onTodoTextInput = (input: unknown) => {
  const event = input as InputEvent;
  currentTodoText.value = (event.target as HTMLInputElement).value;
  // console.log('App -> onTodoTextInput - value:', input);
};

const onTodoAddButtonClick = () => {
  console.log('App -> onTodoAddButtonClick:', currentTodoText.value);
  createAndSaveTodo();
};

const onTodoEditConfirmButtonClick = () => {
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

const onTodoAddInputEnter = () => {
  console.log('App -> onTodoAddInputEnter:', isCurrentTodoTextEmpty.value);
  if (isCurrentTodoTextEmpty.value) return;
  createAndSaveTodo();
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
  if (domInput.value) {
    domInput.value.value = todoText;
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
    <div>
      <input
        ref="todo-text-input"
        @input="onTodoTextInput"
        @keyup.enter="onTodoAddInputEnter"
        type="text"
        placeholder="Enter todo"
      />
      <button
        v-if="!isEditingMode"
        :disabled="isCurrentTodoTextEmpty"
        @click="onTodoAddButtonClick"
      >
        Add Todo
      </button>
      <button
        v-else
        :disabled="isCurrentEditingTodoChanged"
        @click="onTodoEditConfirmButtonClick"
      >
        Confirm
      </button>
    </div>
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
