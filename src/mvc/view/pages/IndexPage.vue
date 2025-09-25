<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute, onBeforeRouteUpdate } from 'vue-router';

import InputWithEditing from '~components/InputWithEditing.vue';
import TodoItem, { type TodoItemCompleteEventData } from '~components/TodoItem.vue';
import { DataState } from '@/constants/enum';

import {
  todosServerService,
} from '@/mvc/controller/services';

import {
  useTodos,
} from '@/mvc/controller/composables';

const ROTUER_QUERY_PARAMS = {
  TODO_ID: 'id',
};

const router = useRouter();
const route = useRoute();

const todos = useTodos();

const todoList = computed(() => todos.list.data.value);

const isTodosListLoading = computed(() => todos.list.isLoading.value);
const isTodosListError = computed(() => todos.list.isError.value);
const isTodosListSuccess = computed(() => todos.list.isSuccess.value);

const inputText = ref('');

const isEditingMode = computed(() => todos.hasSelected.value);

const isInputTextEmpty = computed(() => inputText.value === '');
const isInputTextDifferentFromSelectedTodoText = computed(() => todos.selected.value && inputText.value === todos.selected.value?.text);
const isInputActionDisabled = computed(() => isEditingMode.value ? isInputTextDifferentFromSelectedTodoText.value : isInputTextEmpty.value);

console.log('IndexPage -> setup:', { todos, query: router.currentRoute.value.query, selectedTodo: todos.selected });

const getSelectedTodoIdFromQuery = () => route.query[ROTUER_QUERY_PARAMS.TODO_ID]?.toString();

const updateRouterQuery = () => {
  const query = {
    ...route.query,
    [ROTUER_QUERY_PARAMS.TODO_ID]: todos.selected.value?.id,
  };
  router.push({ query });
};

const clearInput = () => {
  console.log('IndexPage -> clearTodoInputs');
  inputText.value = '';
};

const createAndSaveTodo = () => {
  todos.methods.add(inputText.value);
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

const selectTodoById = (id: string) => {
  console.log('IndexPage -> selectTodoById:', id);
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

const loadTodosList = async() => {
  console.log('IndexPage -> loadTodosList');
  todos.list.state.value = DataState.LOADING;
  return todosServerService.getTodos()
    .then(data => {
      todos.methods.setup(data);
      todos.list.state.value = DataState.SUCCESS;
    })
    .catch(error => {
      todos.list.state.value = DataState.ERROR;
      todos.list.error.value = error.toString();
      console.log('IndexPage -> onMounted error:', error);
      throw new Error();
    });
};

const onTodoAdd = () => {
  console.log('IndexPage -> onTodoAddButtonClick:', inputText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('IndexPage -> onTodoEditButtonClick:', inputText.value);
  if (todos.hasSelected.value) return;
  todos.methods.updateSelectedText(inputText.value);
  todos.methods.resetSelected();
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
  }
};

const onTodoEdit = (index: number) => {
  console.log('IndexPage -> onTodoEditButtonClick:', index);
  selectTodoByIndex(index, true);
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('IndexPage -> onTodoCompleteButtonClick:', data);
  todos.methods.complete(data.index, data.completed);
};

const onTodosListReload = () => {
  console.log('IndexPage -> onReloadTodosList');
  loadTodosList();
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
  loadTodosList()
    .then(() => {
      const todoId = getSelectedTodoIdFromQuery();
      if (todoId) selectTodoById(todoId);
      updateRouterQuery();
    });
});

</script>
<template>
  <div v-if="isTodosListLoading">
    <p>Loading...</p>
  </div>
  <div v-else-if="isTodosListError">
    <p style="font-size: 8px;">
      Error loading todos: <span style="color: red;">{{ todos.list.error }}</span>
    </p>
  </div>
  <div v-else-if="isTodosListSuccess">
    <InputWithEditing
      ref="input-with-editing"
      :is-editing="isEditingMode"
      :is-disabled="isInputActionDisabled"
      @add="onTodoAdd"
      @confirm="onTodoEditConfirm"
      v-model="inputText"
    />
    <div style="margin: 1rem 0;">
      <button @click="onTodosListReload">
        Reload Todo List
      </button>
    </div>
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
  </div>
</template>
