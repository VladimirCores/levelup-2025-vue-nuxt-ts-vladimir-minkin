<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute, onBeforeRouteUpdate } from 'vue-router';

import InputWithEditing from '~components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '~components/TodoItem.vue';

import todosStorageService from '@/mvc/controller/services/storages/todosLocalStorageService';

import { useTodos } from '@/mvc/controller/composables/useTodos';

const ROTUER_QUERY_PARAMS = {
  TODO_ID: 'id',
};

const router = useRouter();
const route = useRoute();

const todos = useTodos(todosStorageService.getTodos());

const todoList = computed(() => todos.list.value);

const inputText = ref('');

const isEditingMode = computed(() => todos.hasSelected.value);

const isInputTextEmpty = computed(() => inputText.value === '');
const isInputTextDifferentFromSelectedTodoText = computed(() => todos.selected.value && inputText.value === todos.selected.value?.text);
const isInputActionDisabled = computed(() => isEditingMode.value ? isInputTextDifferentFromSelectedTodoText.value : isInputTextEmpty.value);

console.log('IndexPage -> setup:', { todos, query: router.currentRoute.value.query, selectedTodo: todos.selected });

const updateRouterQuery = () => {
  const query = {
    ...route.query,
    [ROTUER_QUERY_PARAMS.TODO_ID]: todos.selected.value?.id,
  };
  router.push({ query });
};

const saveTodos = () => {
  console.log('IndexPage -> saveTodosToLocalStorage');
  todosStorageService.save(todos.list.value);
};

const clearInput = () => {
  console.log('IndexPage -> clearTodoInputs');
  inputText.value = '';
};

const createAndSaveTodo = () => {
  todos.methods.add(inputText.value);
  saveTodos();
  clearInput();
};

const selectTodoByIndex = (index: number, shouldUpdateQuery: boolean) => {
  console.log('IndexPage -> selectTodoByIndex:', index, shouldUpdateQuery);
  const todo = todos.methods.getTodo(index);
  inputText.value = todo.text;
  todos.methods.select(index);
  if (shouldUpdateQuery) {
    updateRouterQuery();
  }
};

const selectTodoById = (id?: string) => {
  console.log('IndexPage -> selectTodoById:', id);
  if (!id) { return; }
  const possibleSelectedTodoIndex: number = todos.methods.getTodoIndexById(id);
  if (possibleSelectedTodoIndex > -1) {
    selectTodoByIndex(possibleSelectedTodoIndex, false);
  }
};

const resetSelectedTodo = (shouldUpdateQuery: boolean) => {
  console.log('IndexPage -> resetSelectedTodo:', shouldUpdateQuery);
  todos.methods.resetSelected();
  clearInput();
  if (shouldUpdateQuery) {
    updateRouterQuery();
  }
};

const onTodoAdd = () => {
  console.log('IndexPage -> onTodoAddButtonClick:', inputText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('IndexPage -> onTodoEditButtonClick:', inputText.value);
  if (todos.selected.value === undefined) return;
  todos.methods.updateSelectedText(inputText.value);
  todos.methods.resetSelected();
  saveTodos();
  clearInput();
};

const onTodoEditCancel = () => {
  console.log('IndexPage -> onTodoEditCancelButtonClick');
  resetSelectedTodo(true);
};

const onTodoDelete = (index: number) => {
  console.log('IndexPage -> onTodoDeleteButtonClick:', index);
  const todo = todos.methods.getTodo(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todo.text}?`)) {
    todos.methods.delete(index);
    saveTodos();
  }
};

const onTodoEdit = (index: number) => {
  console.log('IndexPage -> onTodoEditButtonClick:', index);
  selectTodoByIndex(index, true);
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('IndexPage -> onTodoCompleteButtonClick:', data);
  todos.methods.complete(data.index, data.completed);
  saveTodos();
};

watch(route, (value: unknown) => {
  console.log('IndexPage -> watch route:', value);
});

onBeforeRouteUpdate(({ query: toQuery }, { query: fromQuery }) => {
  const toQueryTodoID = toQuery[ROTUER_QUERY_PARAMS.TODO_ID]?.toString() || '';
  const fromQueryTodoID = fromQuery[ROTUER_QUERY_PARAMS.TODO_ID]?.toString() || '';

  console.log('IndexPage -> onBeforeRouteUpdate:', {
    toQueryTodoID, fromQueryTodoID,
  });

  const shouldSelectTodoFromQuery = toQueryTodoID && toQueryTodoID !== fromQueryTodoID;
  if (shouldSelectTodoFromQuery) {
    return selectTodoById(toQueryTodoID);
  }

  const shouldResetSelectedTodo = fromQueryTodoID !== '' && !toQueryTodoID;
  if (shouldResetSelectedTodo) {
    resetSelectedTodo(false);
  }
});

onMounted(() => {
  console.log('IndexPage -> onMounted');
  selectTodoById(route.query[ROTUER_QUERY_PARAMS.TODO_ID]?.toString());
  updateRouterQuery();
});

</script>
<template>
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
</template>
