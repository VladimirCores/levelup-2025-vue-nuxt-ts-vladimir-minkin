<script setup lang="ts">
import { ref, computed, useTemplateRef } from 'vue';

import InputWithEditing from '@/components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '@/components/TodoItem.vue';

import todosStorageService from '@/services/storages/todosLocalStorageService.ts';

import { useTodos } from '@/composables/useTodos';

const APP_TITLE: string = 'CRUD: TODO List';

const {
  todos,
  methods: todosMethods,
} = useTodos(todosStorageService.getTodos());

const currentTodoText = ref('');

const todoEditingIndex = ref<number>();

const domInputWithEditing = useTemplateRef('input-with-editing');

const isEditingMode = ref<boolean>(false);

const isCurrentTodoTextEmpty = computed(() => currentTodoText.value === '');
const isCurrentEditingTodoChanged = computed(() => todoEditingIndex.value !== undefined && currentTodoText.value === todosMethods.getTodo(todoEditingIndex.value).text);

const isInputActionDisabled = computed(() => isEditingMode.value ? isCurrentEditingTodoChanged.value : isCurrentTodoTextEmpty.value);

console.log('App -> setup:', { todos: todos.value });

const disableEditingMode = () => {
  console.log('App -> disableEditing');
  todoEditingIndex.value = undefined;
  isEditingMode.value = false;
};

const saveTodosToLocalStorage = () => {
  console.log('App -> saveTodosToLocalStorage');
  todosStorageService.saveTodos(todos.value);
};

const clearTodoInputs = () => {
  console.log('App -> clearTodoInputs');
  currentTodoText.value = '';
  domInputWithEditing.value?.resetInput();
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
  if (todoEditingIndex.value === undefined) return;
  todosMethods.updateTodoText(currentTodoText.value, todoEditingIndex.value);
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
  const todo = todosMethods.getTodo(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todo.text}?`)) {
    todosMethods.deleteTodo(index);
    saveTodosToLocalStorage();
  }
};

const onTodoEdit = (index: number) => {
  console.log('App -> onTodoEditButtonClick:', index);
  const todo = todosMethods.getTodo(index);
  domInputWithEditing.value?.resetInput(todo.text);
  currentTodoText.value = todo.text;
  todoEditingIndex.value = index;
  isEditingMode.value = true;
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
