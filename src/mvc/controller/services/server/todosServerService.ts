import { TodoVO } from '@/mvc/model';
import { delay } from '@/utils';

let _baseUrl: string;

export default {
  setup(baseUrl: string) {
    _baseUrl = baseUrl;
  },
  deleteById: (id: string) => delay(10000).then(() =>
    fetch(`${_baseUrl}/todos/${id}`, {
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
  save: (data: Record<string, any>) => delay(1000).then(() =>
    fetch(`${_baseUrl}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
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
  getAll: () => delay(3330).then(() =>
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
  getById: (id: string): Promise<TodoVO> =>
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
  update: (id: string, data: Record<string, any>): Promise<TodoVO> =>
    delay(3330).then(() =>
      fetch(`${_baseUrl}/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(json => TodoVO.fromJSON(json))
        .catch(error => {
          console.error('todosServerService -> updateTodo:', error);
          throw error;
        }),
    ),
};
