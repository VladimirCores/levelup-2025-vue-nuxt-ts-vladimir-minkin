<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useTodos } from '@/mvc/controller/composables/useTodos';
import { useRoute } from 'vue-router';
import TodoItem from '~components/TodoItem.vue';
import DataStateError from '~components/DataStateError.vue';
import DataStateProcessing from '~components/DataStateProcessing.vue';
import type { TodoVO } from '@/mvc/model';
import { todosServerService } from '@/mvc/controller/services';
import { useDataState } from '@/mvc/controller/composables/useDataState';
import { DataState } from '@/constants/enum';

const route = useRoute();
const todos = useTodos();

const todoState = useDataState(todos.selected);
const todoVO = computed<TodoVO | undefined>(() => todoState.data.value);

const isTodoLoading = todoState.isLoadingComputed();
const isTodoSuccess = todoState.isSuccessComputed();
const isTodoError = todoState.isErrorComputed();

const selectTodoByIndex = (todoIndex: number) => {
  console.log('TodoPage -> selectTodoByIndex:', todoIndex);
  todos.methods.select(todoIndex);
  if (todos.hasSelected.value) {
    todoState.state.value = DataState.SUCCESS;
  }
};
const getTodoIndexById = (id: string) => todos.methods.getTodoIndexById(id);

const processLoadTodoSuccess = (todoVO: TodoVO) => {
  console.log('TodoPage -> processLoadTodoSuccess');
  todos.methods.setup([todoVO]);
  const todoIndex = getTodoIndexById(todoVO.id as string);
  selectTodoByIndex(todoIndex);
};

const processLoadTodoError = (error: any) => {
  console.error('Error fetching todo:', error);
  todoState.error.value = error.toString();
  todoState.state.value = DataState.ERROR;
};

const loadTodoById = (id: string) => {
  console.log('TodoPage -> loadTodoById:', id);
  todoState.state.value = DataState.LOADING;
  todosServerService.getTodoById(id)
    .then(processLoadTodoSuccess)
    .catch(processLoadTodoError);
};

onMounted(() => {
  console.log('TodoPage -> onMounted');

  const todoId = route.params.id as string;
  const todoIndex = getTodoIndexById(todoId);

  const hasTodoStoredInMemory = todoIndex > -1;

  if (hasTodoStoredInMemory) {
    selectTodoByIndex(todoIndex);
  } else if (todoId) {
    loadTodoById(todoId);
  }
});
</script>
<template>
  <TodoItem
    v-if="isTodoSuccess"
    :item="todoVO as TodoVO"
    :index="todos.methods.getTodoIndexById((todoVO as TodoVO).id)"
    is-read-only
  />
  <DataStateProcessing
    v-else-if="isTodoLoading"
    text="Loading..."
  />
  <DataStateError
    v-else-if="isTodoError"
    :error-text="todoState.error.value"
  />
</template>
