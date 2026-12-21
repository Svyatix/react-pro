# LESSON-3 — Advanced Redux и асинхронность

Ветка `lesson-3`

## Запуск

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
```

## Чеклист

- [x] `getTasks` загружает задачи из JSONPlaceholder через RTK Query. `transformResponse` возвращает `Task[]`, а `tasksApi` экспортирует `useGetTasksQuery` — 3 балла.
- [x] `useTasks` получает данные через `useGetTasksQuery` и сохраняет их в локальном `useState`. `TaskList` отображает задачи через `TaskCard` — 3 балла.
- [x] `useEffect` один раз заполняет локальный список. `removeTask(id: number)` удаляет задачу из локального состояния, а интерфейс обновляет список и счётчик — 3 балла.
- [x] В `shared/api` создан общий `baseApi` с `reducerPath: "api"`, `fetchBaseQuery` и тегом `Tasks` — 1 балл.
- [x] `tasksApi` добавляет `getTasks` через `baseApi.injectEndpoints`. `transformResponse` поддерживает массив от `/todos` и объект `{ todos: [...] }` из условия — 1 балл.
- [x] `baseApi.reducer` и `baseApi.middleware` подключены к Redux store один раз. Приложение получает store через `Provider` — 1 балл.
