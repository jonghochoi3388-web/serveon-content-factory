export default function ErrorBanner({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700">
      <span>⚠ {message}</span>
      <button
        onClick={onRetry}
        className="shrink-0 rounded-md border border-red-300 bg-white px-3 py-1 font-semibold text-red-700 transition-colors hover:bg-red-100"
      >
        다시 시도
      </button>
    </div>
  );
}
