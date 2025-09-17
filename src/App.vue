<script setup lang="ts">
import { ref, computed, useTemplateRef } from 'vue';

import InputWithEditing from '@/components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '@/components/TodoItem.vue';
import { TodoVO } from '@/model';

const APP_TITLE: string = 'CRUD: TODO List';

enum LOCAL_STORAGE_KEYS {
  TODOS = 'todos'
}

const DEFAULT_DELIMITER = ',';

const parseLocalStorageTodos = (
  input?: string | null,
  delimiter: string = DEFAULT_DELIMITER,
  fallbackValue: TodoVO[] = [],
): TodoVO[] => {
  if (!input) {
    return fallbackValue;
  }

  try {
    const data = JSON.parse(input);
    if (Array.isArray(data)) {
      return data.map(json => TodoVO.fromJSON(json)) as TodoVO[];
    }
  } catch (e) {
    console.log('Failed to parse JSON string', input, e);
  }

  return input.split(delimiter).map((text, index) => new TodoVO(String(index), text)) as TodoVO[];
};

const todos = ref<TodoVO[]>(parseLocalStorageTodos(localStorage.getItem(LOCAL_STORAGE_KEYS.TODOS)));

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
  const todosString = JSON.stringify(todos.value);
  localStorage.setItem(LOCAL_STORAGE_KEYS.TODOS, todosString);
};

const addTodoToList = () => {
  console.log('App -> addTodoToList');
  const id = Date.now().toString();
  const text = currentTodoText.value;
  const todoVO = new TodoVO(id, text);
  todos.value.push(todoVO);
};

const updateTodoTextByIndex = (text: string, index: number) => {
  console.log('App -> replaceTodoTextByIndex:', index);
  const todoVO = todos.value[index];
  todoVO.text = text;
  todoVO.modifiedAt = Date.now();
};

const clearTodoInputs = () => {
  console.log('App -> clearTodoInputs');
  currentTodoText.value = '';
  if (domInputWithEditing.value) {
    domInputWithEditing.value.resetInput();
  }
};

const getTodoTextByIndex = (index: number) => todos.value[index].text;

const deleteTodoItemByIndex = (index: number) => {
  console.log('App -> deleteTodoItemByIndex:', index);
  todos.value.splice(index, 1);
};

const createAndSaveTodo = () => {
  addTodoToList();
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
  updateTodoTextByIndex(currentTodoText.value, todoEditingIndex.value);
  saveTodosToLocalStorage();
  disableEditingMode();
  clearTodoInputs();
};

const onTodoEditCancel = () => {
  console.log('App -> onTodoEditCancelButtonClick');
  disableEditingMode();
  clearTodoInputs();
};

const onTodoDelete = (index: number) => {
  console.log('App -> onTodoDeleteButtonClick:', index);
  const todoText = getTodoTextByIndex(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todoText}?`)) {
    deleteTodoItemByIndex(index);
    saveTodosToLocalStorage();
  }
};

const onTodoEdit = (index: number) => {
  console.log('App -> onTodoEditButtonClick:', index);
  const todoText = getTodoTextByIndex(index);
  if (domInputWithEditing.value) {
    domInputWithEditing.value.resetInput(todoText);
  }
  currentTodoText.value = todoText;
  todoEditingIndex.value = index;
  isEditingMode.value = true;
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('App -> onTodoCompleteButtonClick:', data);
  const todoVO = todos.value[data.index];
  todoVO.isCompleted = data.completed;
  todoVO.modifiedAt = Date.now();
  saveTodosToLocalStorage();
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
      <TodoItem
        v-for="(item, index) in todos"
        :item="item"
        :index="index"
        :is-editing="isEditingMode"
        :is-selected="index === todoEditingIndex"
        :key="index"
        @edit="onTodoEdit"
        @delete="onTodoDelete"
        @cancel="onTodoEditCancel"
        @complete="onTodoComplete"
      />
    </ol>
  </main>
</template>
