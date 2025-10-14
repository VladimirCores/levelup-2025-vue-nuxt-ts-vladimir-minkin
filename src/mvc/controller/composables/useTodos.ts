import { ref, computed } from 'vue';

import { TodoVO } from '@/mvc/model';

import { useDataState } from './useDataState';
import { DataState } from '@/constants/enum';
import { delay } from '@/utils';

const todos = ref<TodoVO[]>([]);
const dataState = useDataState(todos);
const selectedTodo = ref<TodoVO | undefined>();

export const useTodos = () => {
  const hasSelected = computed(() => selectedTodo.value !== undefined);

  let uniqueCounter = 0;

  const createTodo = (text: string) => {
    const id = `${Date.now().toString()}${uniqueCounter++}`;
    const todoVO = new TodoVO(id, text);
    console.log('useTodos -> createTodo:', text, JSON.stringify(todoVO));
    return todoVO;
  };

  const addTodo = (todoVO: TodoVO) => {
    console.log('useTodos -> addTodo:', JSON.stringify(todoVO));
    todos.value.push(todoVO);
  };

  const updateTodoTextById = (text: string) => {
    console.log('useTodos -> updateTodoTextById:', text);
    if (!hasSelected.value) throw new Error('No todo selected');
    const selectedTodoId = selectedTodo.value!.id;
    const todoIndex = getTodoIndexById(selectedTodoId);
    updateTodoText(text, todoIndex);
  };

  const updateTodoModified = (todo: TodoVO) => {
    console.log('useTodos -> updateTodoModified:', todo.id, todo.modifiedAt);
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
      reset: () => {
        todos.value = [];
        selectedTodo.value = undefined;
        dataState.state.value = DataState.EMPTY;
      },
      getTodo,
      getTodoById,
      getTodoIndexById,
      setup: (input: TodoVO[]) => todos.value = input,
    },
  };
};

// in-source test suites
if (import.meta.vitest) {
  const { it, expect, describe, beforeEach } = import.meta.vitest;

  describe('useTodos', () => {
    let todos: ReturnType<typeof useTodos>;

    beforeEach(async () => {
      todos = useTodos();
      todos.methods.reset();
      await delay(1);
    });

    describe('createTodo', () => {
      it('should create todo with text and generated id', () => {
        const todoVO = todos.methods.create('test task');
        expect(todoVO.text).toBe('test task');
        expect(todoVO.id).toBeDefined();
        expect(todoVO.isCompleted).toBe(false);
      });

      it('should create todo with unique id', () => {
        const todo1 = todos.methods.create('task 1');
        const todo2 = todos.methods.create('task 2');
        expect(todo1.id).not.toBe(todo2.id);
      });

      it('should handle empty text', () => {
        const todoVO = todos.methods.create('');
        expect(todoVO.text).toBe('');
        expect(todoVO.id).toBeDefined();
      });
    });

    describe('addTodo', () => {
      it('should add todo to list', () => {
        const todoVO = new TodoVO('1', 'test');
        todos.methods.add(todoVO);
        expect(todos.list.data.value).toHaveLength(1);
        expect(todos.list.data.value[0].id).toBe('1');
      });

      it('should add multiple todos', () => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
        todos.methods.add(new TodoVO('3', 'third'));
        expect(todos.list.data.value).toHaveLength(3);
      });

      it('should maintain order of added todos', () => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
        expect(todos.list.data.value[0].text).toBe('first');
        expect(todos.list.data.value[1].text).toBe('second');
      });
    });

    describe('updateTodoTextById', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'test'));
        todos.methods.add(new TodoVO('2', 'second'));
      });

      it('should update selected todo text', async() => {
        todos.methods.select(0);
        const beforeModified = todos.selected.value!.modifiedAt;
        await delay(1);
        todos.methods.updateSelectedText('updated');
        expect(todos.selected.value?.text).toBe('updated');
        expect(todos.selected.value!.modifiedAt).toBeGreaterThan(beforeModified as number);
      });

      it('should throw error when no todo selected', () => {
        expect(() => {
          todos.methods.updateSelectedText('updated');
        }).toThrow('No todo selected');
      });

      it('should update correct todo when multiple exist', () => {
        todos.methods.select(1);
        todos.methods.updateSelectedText('updated second');
        expect(todos.list.data.value[0].text).toBe('test');
        expect(todos.list.data.value[1].text).toBe('updated second');
      });
    });

    describe('completeTodo', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'test'));
      });

      it('should mark todo as completed', async () => {
        todos.methods.complete(0, true);
        expect(todos.list.data.value[0].isCompleted).toBe(true);
      });

      it('should mark todo as not completed', () => {
        todos.methods.complete(0, true);
        todos.methods.complete(0, false);
        expect(todos.list.data.value[0].isCompleted).toBe(false);
      });

      it('should update modifiedAt timestamp', async() => {
        const beforeModified = todos.list.data.value[0].modifiedAt;
        await delay(1);
        todos.methods.complete(0, true);
        expect(todos.list.data.value[0].modifiedAt).toBeGreaterThan(beforeModified as number);
      });
    });

    describe('deleteTodo', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
        todos.methods.add(new TodoVO('3', 'third'));
      });

      it('should delete todo at index', () => {
        todos.methods.delete(1);
        expect(todos.list.data.value).toHaveLength(2);
        expect(todos.list.data.value[0].id).toBe('1');
        expect(todos.list.data.value[1].id).toBe('3');
      });

      it('should delete first todo', () => {
        todos.methods.delete(0);
        expect(todos.list.data.value).toHaveLength(2);
        expect(todos.list.data.value[0].id).toBe('2');
      });

      it('should delete last todo', () => {
        todos.methods.delete(2);
        expect(todos.list.data.value).toHaveLength(2);
        expect(todos.list.data.value[1].id).toBe('2');
      });
    });

    describe('selectTodo', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
      });

      it('should select todo at index', () => {
        todos.methods.select(0);
        expect(todos.selected.value).toBeDefined();
        expect(todos.selected.value?.id).toBe('1');
        expect(todos.selected.value?.isSelected).toBe(true);
      });

      it('should update hasSelected computed', () => {
        expect(todos.hasSelected.value).toBe(false);
        todos.methods.select(0);
        expect(todos.hasSelected.value).toBe(true);
      });

      it('should deselect previous todo when selecting new one', () => {
        todos.methods.select(0);
        const firstTodo = todos.selected.value;
        todos.methods.select(1);
        expect(firstTodo?.isSelected).toBe(false);
        expect(todos.selected.value?.id).toBe('2');
        expect(todos.selected.value?.isSelected).toBe(true);
      });
    });

    describe('resetSelectedTodo', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'test'));
        todos.methods.select(0);
      });

      it('should reset selected todo', () => {
        const previousSelected = todos.selected.value;
        todos.methods.resetSelected();
        expect(todos.selected.value).toBeUndefined();
        expect(previousSelected?.isSelected).toBe(false);
      });

      it('should update hasSelected to false', () => {
        expect(todos.hasSelected.value).toBe(true);
        todos.methods.resetSelected();
        expect(todos.hasSelected.value).toBe(false);
      });

      it('should handle reset when no todo selected', () => {
        todos.methods.resetSelected();
        expect(() => {
          todos.methods.resetSelected();
        }).not.toThrow();
      });
    });

    describe('getTodo', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
      });

      it('should get todo at index', () => {
        const todo = todos.methods.getTodo(0);
        expect(todo.id).toBe('1');
        expect(todo.text).toBe('first');
      });

      it('should get correct todo for different indices', () => {
        expect(todos.methods.getTodo(0).id).toBe('1');
        expect(todos.methods.getTodo(1).id).toBe('2');
      });
    });

    describe('getTodoIndexById', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
        todos.methods.add(new TodoVO('3', 'third'));
      });

      it('should return correct index for existing id', () => {
        expect(todos.methods.getTodoIndexById('1')).toBe(0);
        expect(todos.methods.getTodoIndexById('2')).toBe(1);
        expect(todos.methods.getTodoIndexById('3')).toBe(2);
      });

      it('should return -1 for non-existing id', () => {
        expect(todos.methods.getTodoIndexById('999')).toBe(-1);
      });
    });

    describe('getTodoById', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
      });

      it('should return todo with matching id', () => {
        const todo = todos.methods.getTodoById('2');
        expect(todo.id).toBe('2');
        expect(todo.text).toBe('second');
      });

      it('should handle non-existing id', () => {
        const todo = todos.methods.getTodoById('999');
        expect(todo).toBeUndefined();
      });
    });

    describe('setup', () => {
      it('should initialize todos with provided array', () => {
        const initialTodos = [
          new TodoVO('1', 'first'),
          new TodoVO('2', 'second'),
        ];
        todos.methods.setup(initialTodos);
        expect(todos.list.data.value).toHaveLength(2);
        expect(todos.list.data.value[0].id).toBe('1');
        expect(todos.list.data.value[1].id).toBe('2');
      });

      it('should replace existing todos', () => {
        todos.methods.add(new TodoVO('1', 'old'));
        const newTodos = [new TodoVO('2', 'new')];
        todos.methods.setup(newTodos);
        expect(todos.list.data.value).toHaveLength(1);
        expect(todos.list.data.value[0].id).toBe('2');
      });

      it('should handle empty array', () => {
        todos.methods.add(new TodoVO('1', 'test'));
        todos.methods.setup([]);
        expect(todos.list.data.value).toHaveLength(0);
      });
    });

    describe('hasSelected computed', () => {
      beforeEach(() => {
        todos.methods.add(new TodoVO('1', 'test'));
      });

      it('should be false initially', () => {
        expect(todos.hasSelected.value).toBe(false);
      });

      it('should be true when todo is selected', () => {
        todos.methods.select(0);
        expect(todos.hasSelected.value).toBe(true);
      });

      it('should be false after reset', () => {
        todos.methods.select(0);
        todos.methods.resetSelected();
        expect(todos.hasSelected.value).toBe(false);
      });
    });

    describe('integration tests', () => {
      it('should handle complete workflow: create, add, select, update, complete, delete', () => {
        const todoVO = todos.methods.create('test task');
        todos.methods.add(todoVO);
        expect(todos.list.data.value).toHaveLength(1);

        todos.methods.select(0);
        expect(todos.hasSelected.value).toBe(true);

        todos.methods.updateSelectedText('updated task');
        expect(todos.list.data.value[0].text).toBe('updated task');

        todos.methods.complete(0, true);
        expect(todos.list.data.value[0].isCompleted).toBe(true);

        todos.methods.resetSelected();
        expect(todos.hasSelected.value).toBe(false);

        todos.methods.delete(0);
        expect(todos.list.data.value).toHaveLength(0);
      });

      it('should maintain data integrity with multiple operations', () => {
        todos.methods.add(new TodoVO('1', 'first'));
        todos.methods.add(new TodoVO('2', 'second'));
        todos.methods.add(new TodoVO('3', 'third'));

        todos.methods.select(1);
        todos.methods.updateSelectedText('updated second');
        todos.methods.complete(1, true);

        expect(todos.list.data.value[1].text).toBe('updated second');
        expect(todos.list.data.value[1].isCompleted).toBe(true);
        expect(todos.list.data.value[0].text).toBe('first');
        expect(todos.list.data.value[2].text).toBe('third');
      });
    });
  });
}
