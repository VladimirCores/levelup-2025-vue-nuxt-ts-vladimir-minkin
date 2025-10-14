<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute, onBeforeRouteUpdate } from 'vue-router';

import InputWithEditing from '~components/InputWithEditing.vue';
import DataStateError from '~components/DataStateError.vue';
import DataStateProcessing from '~components/DataStateProcessing.vue';
import ButtonReload from '~components/buttons/ButtonReload.vue';
import TodoList from '~components/TodoList.vue';
import TodoItem, { type TodoItemCompleteEventData } from '~components/TodoItem.vue';
import { DataState } from '@/constants/enum';

import {
  todosServerService,
} from '@/mvc/controller/services';

import {
  useTodos,
} from '@/mvc/controller/composables';
import { TodoVO } from '@/mvc/model';

const ROTUER_QUERY_PARAMS = {
  TODO_ID: 'id',
};

const router = useRouter();
const route = useRoute();

const todos = useTodos();

const todoList = computed(() => todos.list.data.value);
const todoListError = computed(() => todos.list.error.value);

const isTodosListLoading = todos.list.isLoadingComputed();
const isTodosListUpdating = todos.list.isUpdatingComputed();
const isTodosListError = todos.list.isErrorComputed();
const isTodosListSending = todos.list.isSendingComputed();
const isTodosListSuccess = todos.list.isSuccessComputed();

const isPageReady = ref(isTodosListSuccess.value);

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

const selectTodoById = (id: string) => {
  console.log('IndexPage -> selectTodoById:', id);
  const possibleSelectedTodoIndex: number = todos.methods.getTodoIndexById(id);
  if (possibleSelectedTodoIndex > -1) {
    todos.methods.select(possibleSelectedTodoIndex);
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

const processTodoListError = (error: Error) => {
  todos.list.state.value = DataState.ERROR;
  todos.list.error.value = error.toString();
  console.log('IndexPage -> processTodoListError error:', error);
  throw new Error();
};

const processTodoListSuccess = (data: TodoVO[]) => {
  console.log('IndexPage -> processTodoListSuccess', data);
  todos.methods.setup(data);
  todos.list.state.value = DataState.SUCCESS;
};

const processTodoSaveSuccess = (todoVO: TodoVO) => {
  console.log('IndexPage -> processTodoSaveSuccess -> SUCCESS');
  todos.list.state.value = DataState.SUCCESS;
  todos.methods.add(todoVO);
  clearInput();
};

const processTodoDeleteSuccess = (todoVO: TodoVO) => {
  console.log('IndexPage -> processTodoDeleteSuccess -> SUCCESS');
  const index = todos.methods.getTodoIndexById(todoVO.id);
  todos.methods.delete(index);
  todos.list.state.value = DataState.SUCCESS;
};

const deleteTodoByIndex = async(index: number) => {
  console.log('IndexPage -> deleteTodoByIndex', index);
  const todoVO = todos.methods.getTodo(index);
  todoVO.isDeleting = true;
  todos.list.state.value = DataState.DELETING;
  todosServerService.deleteById(todoVO.id)
    .then(() => processTodoDeleteSuccess(todoVO))
    .catch(processTodoListError)
    .finally(() => {
      todoVO.isDeleting = false;
    });
};

const createAndSaveTodo = () => {
  console.log('IndexPage -> createAndSaveTodo');
  const todoVO = todos.methods.create(inputText.value);
  todos.list.state.value = DataState.SENDING;
  todosServerService.save(TodoVO.withoutLocalState(todoVO))
    .then(() => processTodoSaveSuccess(todoVO))
    .catch(processTodoListError);
};

const updateTodoById = async(todoDataForUpdate: TodoVO) => {
  const originalTodoVO = todos.methods.getTodoById(todoDataForUpdate.id);
  todos.list.state.value = DataState.UPDATING;
  originalTodoVO.isUpdating = true;
  return todosServerService.update(
    todoDataForUpdate.id,
    TodoVO.withoutLocalState(todoDataForUpdate),
  )
    .then(() => {
      todos.list.state.value = DataState.SUCCESS;
    })
    .catch(processTodoListError)
    .finally(() => {
      originalTodoVO.isUpdating = false;
    });
};

const loadTodosList = async() => {
  console.log('IndexPage -> loadTodosList');
  todos.list.state.value = DataState.LOADING;
  return todosServerService.getAll()
    .then(processTodoListSuccess)
    .catch(processTodoListError);
};

const onTodoAdd = () => {
  console.log('IndexPage -> onTodoAddButtonClick:', inputText.value);
  createAndSaveTodo();
};

const onTodoEditConfirm = () => {
  console.log('IndexPage -> onTodoEditButtonClick:', inputText.value, todos.hasSelected.value);
  if (!todos.hasSelected.value) return;
  const todoVO = todos.selected.value as TodoVO;
  const todoCopyForUpdate = TodoVO.prepareTodoForUpdateText(todoVO, inputText.value);
  updateTodoById(todoCopyForUpdate)
    .then(() => {
      todos.methods.updateSelectedText(todoCopyForUpdate.text);
    });
};

const onTodoEditCancel = () => {
  console.log('IndexPage -> onTodoEditCancelButtonClick');
  resetSelectedTodo(true);
};

const onTodoDelete = (index: number) => {
  console.log('IndexPage -> onTodoDeleteButtonClick:', index);
  const todo = todos.methods.getTodo(index);
  if (window.confirm(`Are you sure you want to delete todo: ${todo.text}?`)) {
    deleteTodoByIndex(index);
  }
};

const onTodoEdit = (index: number) => {
  console.log('IndexPage -> onTodoEditButtonClick:', index);
  todos.methods.select(index);
};

const onTodoComplete = (data: TodoItemCompleteEventData) => {
  console.log('IndexPage -> onTodoCompleteButtonClick:', data);
  const todoVO = todos.methods.getTodo(data.index);
  const todoCopyForUpdate = TodoVO.prepareTodoForUpdateComplete(todoVO, data.completed);
  updateTodoById(todoCopyForUpdate)
    .then(() => {
      const index = todos.methods.getTodoIndexById(todoCopyForUpdate.id);
      todos.methods.complete(index, data.completed);
    });
};

const onTodosListReload = () => {
  console.log('IndexPage -> onReloadTodosList');
  loadTodosList();
};

watch(route, (value: unknown) => {
  console.log('IndexPage -> watch route:', value);
});

watch(() => todos.selected.value, (value: TodoVO | undefined) => {
  console.log('IndexPage -> watch selected:', value);
  inputText.value = value?.text || '';
  updateRouterQuery();
}, { immediate: true });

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
  if (!isPageReady.value) {
    loadTodosList()
      .then(() => {
        const todoId = getSelectedTodoIdFromQuery();
        if (todoId) selectTodoById(todoId);
        updateRouterQuery();
        isPageReady.value = true;
      });
  }
});

</script>
<template>
  <div v-if="!isPageReady">
    <div v-if="isTodosListLoading" data-testid="loading-indicator">
      <p>Loading...</p>
    </div>
    <div v-else-if="isTodosListError">
      <DataStateError :error-text="todoListError" />
      <ButtonReload text="Todo List" @reload="onTodosListReload" />
    </div>
  </div>
  <div v-else class="flex flex-col gap-2 p-2">
    <div class="w-full">
      <InputWithEditing
        ref="input-with-editing"
        :is-editing="isEditingMode"
        :is-disabled="isInputActionDisabled"
        :is-sending="isTodosListSending"
        :disabled="isTodosListLoading || isTodosListUpdating"
        @add="onTodoAdd"
        @confirm="onTodoEditConfirm"
        v-model="inputText"
      />
    </div>
    <DataStateError v-if="isTodosListError" :error-text="todoListError" />
    <ButtonReload
      text="Todo List"
      :disabled="isTodosListLoading"
      @reload="onTodosListReload"
    />
    <DataStateProcessing
      v-if="isTodosListLoading"
      :size="16"
    />
    <TodoList v-else>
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
    </TodoList>
  </div>
</template>
