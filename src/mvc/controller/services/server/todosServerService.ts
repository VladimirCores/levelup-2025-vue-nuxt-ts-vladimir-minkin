import { delay } from '@/utils';

let _baseUrl: string;

export default {
  setup(baseUrl: string) {
    _baseUrl = baseUrl;
  },
  getTodos: () => delay(0).then(() =>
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
};
