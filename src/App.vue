<script setup lang="ts">
import { ref, computed } from 'vue';

import InputWithEditing from '@/components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '@/components/TodoItem.vue';

import todosStorageService from '@/services/storages/todosLocalStorageService.ts';

import { useTodos } from '@/composables/useTodos';

const APP_TITLE: string = 'CRUD: TODO List';

const todos = useTodos(todosStorageService.getTodos());
const todoList = computed(() => todos.list.value);

const currentTodoText = ref('');

const isEditingMode = computed(() => !!todos.selected.value);

const isCurrentTodoTextEmpty = computed(() => currentTodoText.value === '');
const isCurrentEditingTodoChanged = computed(() => todos.selected.value && currentTodoText.value === todos.selected.value?.text);

const isInputActionDisabled = computed(() => isEditingMode.value ? isCurrentEditingTodoChanged.value : isCurrentTodoTextEmpty.value);

console.log('App -> setup:', { todos });

const saveTodosToLocalStorage = () => {
  console.log('App -> saveTodosToLocalStorage');
  todosStorageService.save(todos.list.value);
};

const clearTodoInputs = () => {
  console.log('App -> clearTodoInputs');
  currentTodoText.value = '';
};

const createAndSaveTodo = () => {
  todos.methods.add(currentTodoText.value);
  saveTodosToLocalStorage();
  clearTodoInputs();
};

const onTodoAdd = () => {
  console.log('App -> onTodoAddButtonClick:', currentTodoText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('App -> onTodoEditButtonClick:', currentTodoText.value);
  if (todos.selected.value === undefined) return;
  todos.methods.updateSelectedText(currentTodoText.value);
  todos.methods.resetSelected();
  saveTodosToLocalStorage();
  clearTodoInputs();
};

const onTodoEditCancel = () => {
  console.log('App -> onTodoEditCancelButtonClick');
  todos.methods.resetSelected();
  clearTodoInputs();
};

const onTodoDelete = (index: number) => {
  console.log('App -> onTodoDeleteButtonClick:', index);
  const todo = todos.methods.getTodo(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todo.text}?`)) {
    todos.methods.delete(index);
    saveTodosToLocalStorage();
  }
};

const onTodoEdit = (index: number) => {
  console.log('App -> onTodoEditButtonClick:', index);
  const todo = todos.methods.getTodo(index);
  currentTodoText.value = todo.text;
  todos.methods.select(index);
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('App -> onTodoCompleteButtonClick:', data);
  todos.methods.complete(data.index, data.completed);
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
        v-for="(item, index) in todoList"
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
