import { TodoVO } from '@/mvc/model';

const DB_NAME = 'TodoDB';
const DB_VERSION = 1;
const STORE_NAME = 'todos';

let _db: IDBDatabase | null = null;

function getDatabase(): Promise<IDBDatabase> {
  if (_db) {
    return Promise.resolve(_db);
  }
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => {
      _db = (event.target as IDBOpenDBRequest).result;
      resolve(_db);
    };

    request.onerror = (event) => {
      reject('Error opening database: ' + (event.target as IDBOpenDBRequest).error);
    };
  });
}

export default {
  save: async (todo: TodoVO): Promise<void> => {
    const db = await getDatabase();
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.put(todo); // Use put to add or update

      request.onsuccess = () => {
        resolve();
      };

      request.onerror = (event) => {
        reject('Error saving todo: ' + (event.target as IDBRequest).error);
      };
    });
  },

  retrieve: async (): Promise<TodoVO[]> => {
    const db = await getDatabase();
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.getAll();

      request.onsuccess = () => {
        const todosData = request.result;
        const todos: TodoVO[] = todosData.map((data: any) => TodoVO.fromJSON(data));
        resolve(todos);
      };

      request.onerror = (event) => {
        reject('Error retrieving todos: ' + (event.target as IDBRequest).error);
      };
    });
  },

  getById: async (id: string): Promise<TodoVO | null> => {
    const db = await getDatabase();
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.get(id);

      request.onsuccess = (event) => {
        const todoData = (event.target as IDBRequest).result;
        if (todoData) {
          resolve(TodoVO.fromJSON(todoData));
        } else {
          resolve(null);
        }
      };

      request.onerror = (event) => {
        reject('Error retrieving todo by ID: ' + (event.target as IDBRequest).error);
      };
    });
  },
};
