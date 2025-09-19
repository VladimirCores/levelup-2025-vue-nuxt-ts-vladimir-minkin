<script setup lang="ts">
import { ref, computed } from 'vue';

import InputWithEditing from '@/components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '@/components/TodoItem.vue';

import todosStorageService from '@/services/storages/todosLocalStorageService.ts';

import { useTodos } from '@/composables/useTodos';

const APP_TITLE: string = 'CRUD: TODO List';

const {
  todos,
  selectedTodo,
  methods: todosMethods,
} = useTodos(todosStorageService.getTodos());

const currentTodoText = ref('');

const isEditingMode = computed(() => !!selectedTodo.value);

const isCurrentTodoTextEmpty = computed(() => currentTodoText.value === '');
const isCurrentEditingTodoChanged = computed(() => selectedTodo.value && currentTodoText.value === selectedTodo.value?.text);

const isInputActionDisabled = computed(() => isEditingMode.value ? isCurrentEditingTodoChanged.value : isCurrentTodoTextEmpty.value);

console.log('App -> setup:', { todos: todos.value });

const saveTodosToLocalStorage = () => {
  console.log('App -> saveTodosToLocalStorage');
  todosStorageService.saveTodos(todos.value);
};

const clearTodoInputs = () => {
  console.log('App -> clearTodoInputs');
  currentTodoText.value = '';
};

const createAndSaveTodo = () => {
  todosMethods.addTodo(currentTodoText.value);
  saveTodosToLocalStorage();
  clearTodoInputs();
};

const onTodoAdd = () => {
  console.log('App -> onTodoAddButtonClick:', currentTodoText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('App -> onTodoEditButtonClick:', currentTodoText.value);
  if (selectedTodo.value === undefined) return;
  todosMethods.updateTodoTextById(currentTodoText.value, selectedTodo.value.id);
  todosMethods.resetSelectedTodo();
  saveTodosToLocalStorage();
  clearTodoInputs();
};

const onTodoEditCancel = () => {
  console.log('App -> onTodoEditCancelButtonClick');
  todosMethods.resetSelectedTodo();
  clearTodoInputs();
};

const onTodoDelete = (index: number) => {
  console.log('App -> onTodoDeleteButtonClick:', index);
  const todo = todosMethods.getTodo(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todo.text}?`)) {
    todosMethods.deleteTodo(index);
    saveTodosToLocalStorage();
  }
};

const onTodoEdit = (index: number) => {
  console.log('App -> onTodoEditButtonClick:', index);
  const todo = todosMethods.getTodo(index);
  currentTodoText.value = todo.text;
  todosMethods.selectTodo(index);
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('App -> onTodoCompleteButtonClick:', data);
  todosMethods.completeTodo(data.index, data.completed);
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
        :key="index"
        @edit="onTodoEdit"
        @delete="onTodoDelete"
        @cancel="onTodoEditCancel"
        @complete="onTodoComplete"
      />
    </ol>
  </main>
</template>
