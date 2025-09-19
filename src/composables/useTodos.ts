import { TodoVO } from '@/model';
import { ref } from 'vue';

export const useTodos = (initialTodos: TodoVO[]) => {
  const todos = ref<TodoVO[]>(initialTodos);
  const selectedTodo = ref<TodoVO | undefined>();

  const addTodo = (text: string) => {
    console.log('useTodos -> addTodo:', text);
    const id = Date.now().toString();
    const todoVO = new TodoVO(id, text);
    todos.value.push(todoVO);
  };

  const updateTodoTextById = (text: string, id: string) => {
    console.log('useTodos -> updateTodoTextById:', text, id);
    const todoIndex = todos.value.findIndex(todo => todo.id === id);
    updateTodoText(text, todoIndex);
  };

  const updateTodoText = (text: string, index: number) => {
    console.log('useTodos -> updateTodo:', index);
    const todoVO = getTodo(index);
    todoVO.text = text;
    todoVO.modifiedAt = Date.now();
  };

  const deleteTodo = (index: number) => {
    console.log('useTodos -> deleteTodo:', index);
    todos.value.splice(index, 1);
  };

  const completeTodo = (index: number, completed: boolean) => {
    console.log('useTodos -> completeTodo:', index);
    const todoVO = getTodo(index);
    todoVO.isCompleted = completed;
    todoVO.modifiedAt = Date.now();
  };

  const getTodo = (index: number) => todos.value[index];

  const selectTodo = (index: number) => {
    console.log('useTodos -> selectTodo:', index);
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
    todos,
    selectedTodo,
    methods: {
      addTodo,
      updateTodoText,
      updateTodoTextById,
      completeTodo,
      deleteTodo,
      selectTodo,
      resetSelectedTodo,
      getTodo,
    },
  };
};
