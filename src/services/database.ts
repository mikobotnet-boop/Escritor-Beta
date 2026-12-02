import type { Chapter, Project } from '../types/models';
const DB_NAME = 'escritor-beta-db';
const DB_VERSION = 1;
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('projects')) db.createObjectStore('projects', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('chapters')) {
        const store = db.createObjectStore('chapters', { keyPath: 'id' });
        store.createIndex('projectId', 'projectId', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function requestResult<T>(storeName: string, mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, mode);
    const request = action(transaction.objectStore(storeName));
    request.onsuccess = () => resolve(request.result as T);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
    transaction.onerror = () => reject(transaction.error);
  });
}
export function newId(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}
async function deleteProjectWithChapters(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['projects', 'chapters'], 'readwrite');
    const chapters = transaction.objectStore('chapters');
    const keys = chapters.index('projectId').getAllKeys(id);
    keys.onsuccess = () => {
      for (const key of keys.result) chapters.delete(key);
      transaction.objectStore('projects').delete(id);
    };
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error); };
    transaction.onabort = () => { db.close(); reject(transaction.error); };
  });
}
export const database = {
  deleteProjectWithChapters,
  getProjects: () => requestResult<Project[]>('projects', 'readonly', (store) => store.getAll()),
  saveProject: (project: Project) => requestResult<IDBValidKey>('projects', 'readwrite', (store) => store.put(project)),
  deleteProject: (id: string) => requestResult<undefined>('projects', 'readwrite', (store) => store.delete(id)),
  getChapters: (projectId: string) => requestResult<Chapter[]>('chapters', 'readonly', (store) => store.index('projectId').getAll(projectId)),
  saveChapter: (chapter: Chapter) => requestResult<IDBValidKey>('chapters', 'readwrite', (store) => store.put(chapter)),
  deleteChapter: (id: string) => requestResult<undefined>('chapters', 'readwrite', (store) => store.delete(id)),
};