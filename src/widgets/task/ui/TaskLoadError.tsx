export function TaskLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div>
      <p role="alert">Не удалось загрузить задачи.</p>
      <button type="button" onClick={onRetry}>
        Повторить
      </button>
    </div>
  );
}
