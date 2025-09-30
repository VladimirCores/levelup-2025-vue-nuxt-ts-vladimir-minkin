import { TodoVO } from '@/mvc/model';
import { delay } from '@/utils';

let _baseUrl: string;

export default {
  setup(baseUrl: string) {
    _baseUrl = baseUrl;
  },
  deleteTodo: (todoVO: TodoVO) => delay(10000).then(() =>
    fetch(`${_baseUrl}/todos/${todoVO.id}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .catch(error => {
        console.error('todosServerService -> deleteTodo:', error);
        throw error;
      }),
  ),
  saveTodo: ({
   isSelected: _,
   isDeleting: __,
   ...todoVO
  }: TodoVO) => delay(1000).then(() =>
    fetch(`${_baseUrl}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoVO),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(json => TodoVO.fromJSON(json))
      .catch(error => {
        console.error('todosServerService -> saveTodo:', error);
        throw error;
      }),
  ),
  getTodos: () => delay(3330).then(() =>
    fetch(`${_baseUrl}/todos`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .catch(error => {
        console.error('todosServerService -> getTodos:', error);
        throw error;
      }),
  ),
  getTodoById: (id: string): Promise<TodoVO> =>
    delay(3330).then(() =>
      fetch(`${_baseUrl}/todos/${id}`)
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .catch(error => {
          console.error('todosServerService -> getTodoById:', error);
          throw error;
        }),
    ),
};
