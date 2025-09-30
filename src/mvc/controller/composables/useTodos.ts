import { ref, computed } from 'vue';

import { TodoVO } from '@/mvc/model';

import { useDataState } from './useDataState';

const todos = ref<TodoVO[]>([]);
const dataState = useDataState(todos);

export const useTodos = () => {
  const selectedTodo = ref<TodoVO | undefined>();
  const hasSelected = computed(() => selectedTodo.value !== undefined);

  const createTodo = (text: string) => {
    const id = Date.now().toString();
    const todoVO = new TodoVO(id, text);
    console.log('useTodos -> createTodo:', text, JSON.stringify(todoVO));
    return todoVO;
  };

  const addTodo = (todoVO: TodoVO) => {
    console.log('useTodos -> addTodo:', JSON.stringify(todoVO));
    todos.value.push(todoVO);
  };

  const updateTodoTextById = (text: string, modifiedAt?: string) => {
    console.log('useTodos -> updateTodoTextById:', text);
    if (!hasSelected.value) throw new Error('No todo selected');
    const selectedTodoId = selectedTodo.value!.id;
    const todoIndex = getTodoIndexById(selectedTodoId);
    updateTodoText(text, todoIndex);
  };

  const updateTodoModified = (todo: TodoVO) => {
    console.log('useTodos -> updateTodoModified:', todo.id);
    todo.modifiedAt = Date.now();
  };

  const updateTodoText = (text: string, index: number) => {
    console.log('useTodos -> updateTodo:', index);
    const todoVO = getTodo(index);
    todoVO.text = text;
    updateTodoModified(todoVO);
  };

  const deleteTodo = (index: number) => {
    console.log('useTodos -> deleteTodo:', index);
    todos.value.splice(index, 1);
  };

  const completeTodo = (index: number, completed: boolean) => {
    console.log('useTodos -> completeTodo:', index);
    const todoVO = getTodo(index);
    todoVO.isCompleted = completed;
    updateTodoModified(todoVO);
  };

  const getTodo = (index: number) => todos.value[index];
  const getTodoIndexById = (id: string) => todos.value.findIndex(t => t.id === id);
  const getTodoById = (id: string) => getTodo(getTodoIndexById(id));

  const selectTodo = (index: number) => {
    console.log('useTodos -> selectTodo:', index);
    resetSelectedTodo();
    selectedTodo.value = getTodo(index);
    selectedTodo.value.isSelected = true;
  };

  const resetSelectedTodo = () => {
    console.log('useTodos -> resetSelectedTodo:',  selectedTodo.value);
    if (selectedTodo.value) {
      selectedTodo.value.isSelected = false;
      selectedTodo.value = undefined;
    }
  };

  return {
    list: dataState,
    selected: selectedTodo,
    hasSelected,
    methods: {
      create: createTodo,
      add: addTodo,
      updateSelectedText: updateTodoTextById,
      complete: completeTodo,
      delete: deleteTodo,
      select: selectTodo,
      resetSelected: resetSelectedTodo,
      getTodo,
      getTodoById,
      getTodoIndexById,
      setup: (input: TodoVO[]) => todos.value = input,
    },
  };
};
