<script setup lang="ts">
import { ref, computed } from 'vue';

import InputWithEditing from '@/components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '@/components/TodoItem.vue';

import todosStorageService from '@/services/storages/todosLocalStorageService.ts';

import { useTodos } from '@/composables/useTodos';

const APP_TITLE: string = 'CRUD: TODO List';

const todos = useTodos(todosStorageService.getTodos());
const todoList = computed(() => todos.list.value);

const inputText = ref('');

const isEditingMode = computed(() => todos.hasSelected.value);

const isInputTextEmpty = computed(() => inputText.value === '');
const isInputTextDifferentFromSelectedTodoText = computed(() => todos.selected.value && inputText.value === todos.selected.value?.text);
const isInputActionDisabled = computed(() => isEditingMode.value ? isInputTextDifferentFromSelectedTodoText.value : isInputTextEmpty.value);

console.log('App -> setup:', { todos });

const saveTodos = () => {
  console.log('App -> saveTodosToLocalStorage');
  todosStorageService.save(todos.list.value);
};

const clearInput = () => {
  console.log('App -> clearTodoInputs');
  inputText.value = '';
};

const createAndSaveTodo = () => {
  todos.methods.add(inputText.value);
  saveTodos();
  clearInput();
};

const onTodoAdd = () => {
  console.log('App -> onTodoAddButtonClick:', inputText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('App -> onTodoEditButtonClick:', inputText.value);
  if (todos.selected.value === undefined) return;
  todos.methods.updateSelectedText(inputText.value);
  todos.methods.resetSelected();
  saveTodos();
  clearInput();
};

const onTodoEditCancel = () => {
  console.log('App -> onTodoEditCancelButtonClick');
  todos.methods.resetSelected();
  clearInput();
};

const onTodoDelete = (index: number) => {
  console.log('App -> onTodoDeleteButtonClick:', index);
  const todo = todos.methods.getTodo(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todo.text}?`)) {
    todos.methods.delete(index);
    saveTodos();
  }
};

const onTodoEdit = (index: number) => {
  console.log('App -> onTodoEditButtonClick:', index);
  const todo = todos.methods.getTodo(index);
  inputText.value = todo.text;
  todos.methods.select(index);
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('App -> onTodoCompleteButtonClick:', data);
  todos.methods.complete(data.index, data.completed);
  saveTodos();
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
      v-model="inputText"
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
