import { TodoVO } from '@/model';
import { ref } from 'vue';

export const useTodos = (initialTodos: TodoVO[]) => {
  const todos = ref<TodoVO[]>(initialTodos);

  const addTodo = (text: string) => {
    console.log('useTodos -> addTodo:', text);
    const id = Date.now().toString();
    const todoVO = new TodoVO(id, text);
    todos.value.push(todoVO);
  };

  const updateTodoText = (text: string, index: number) => {
    console.log('useTodos -> updateTodo:', index);
    const todoVO = todos.value[index];
    todoVO.text = text;
    todoVO.modifiedAt = Date.now();
  };

  const deleteTodo = (index: number) => {
    console.log('useTodos -> deleteTodo:', index);
    todos.value.splice(index, 1);
  };

  const completeTodo = (index: number, completed: boolean) => {
    console.log('useTodos -> completeTodo:', index);
    const todoVO = todos.value[index];
    todoVO.isCompleted = completed;
    todoVO.modifiedAt = Date.now();
  };

  const getTodo = (index: number) => todos.value[index];

  return {
    todos,
    methods: {
      addTodo,
      updateTodoText,
      completeTodo,
      deleteTodo,
      getTodo,
    },
  };
};
