import { TodoVO } from '@/mvc/model';
import { ref, computed } from 'vue';

import todosLocalStorageService from '@/mvc/controller/services/storages/todosLocalStorageService';
const todos = ref<TodoVO[]>(todosLocalStorageService.getTodos());

const saveTodos = () => todosLocalStorageService.save(todos.value);

export const useTodos = () => {
  const selectedTodo = ref<TodoVO | undefined>();
  const hasSelected = computed(() => selectedTodo.value !== undefined);

  const addTodo = (text: string) => {
    console.log('useTodos -> addTodo:', text);
    const id = Date.now().toString();
    const todoVO = new TodoVO(id, text);
    todos.value.push(todoVO);
    saveTodos();
  };

  const updateTodoTextById = (text: string) => {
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
    saveTodos();
  };

  const deleteTodo = (index: number) => {
    console.log('useTodos -> deleteTodo:', index);
    todos.value.splice(index, 1);
    saveTodos();
  };

  const completeTodo = (index: number, completed: boolean) => {
    console.log('useTodos -> completeTodo:', index);
    const todoVO = getTodo(index);
    todoVO.isCompleted = completed;
    updateTodoModified(todoVO);
    saveTodos();
  };

  const getTodo = (index: number) => todos.value[index];
  const getTodoIndexById = (id: string) => todos.value.findIndex(t => t.id === id);

  const selectTodo = (index: number) => {
    console.log('useTodos -> selectTodo:', index);
    resetSelectedTodo();
    selectedTodo.value = getTodo(index);
    selectedTodo.value.isSelected = true;
  };

  const resetSelectedTodo = () => {
    console.log('useTodos -> resetSelectedTodo');
    if (selectedTodo.value) {
      selectedTodo.value.isSelected = false;
      selectedTodo.value = undefined;
    }
  };

  return {
    list: todos,
    selected: selectedTodo,
    hasSelected,
    methods: {
      add: addTodo,
      updateSelectedText: updateTodoTextById,
      complete: completeTodo,
      delete: deleteTodo,
      select: selectTodo,
      resetSelected: resetSelectedTodo,
      getTodo,
      getTodoIndexById,
    },
  };
};
