import { TodoVO } from '@/model';

const DEFAULT_DELIMITER = ',';

enum LOCAL_STORAGE_KEYS {
  TODOS = 'todos'
}

const parseLocalStorageTodos = (
  input?: string | null,
  delimiter: string = DEFAULT_DELIMITER,
  fallbackValue: TodoVO[] = [],
): TodoVO[] => {
  if (!input) {
    return fallbackValue;
  }

  try {
    const data = JSON.parse(input);
    if (Array.isArray(data)) {
      return data.map(json => TodoVO.fromJSON(json)) as TodoVO[];
    }
  } catch (e) {
    console.log('Failed to parse JSON string', input, e);
  }

  return input.split(delimiter).map((text, index) => new TodoVO(String(index), text)) as TodoVO[];
};

export default {
  saveTodos: (todos: TodoVO[]) => {
    const todosString = JSON.stringify(todos);
    console.log('todosLocalStorageService -> saveTodos');
    localStorage.setItem(LOCAL_STORAGE_KEYS.TODOS, todosString);
  },
  getTodos: () => parseLocalStorageTodos(localStorage.getItem(LOCAL_STORAGE_KEYS.TODOS)),
};
