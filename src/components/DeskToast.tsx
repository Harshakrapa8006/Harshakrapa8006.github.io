interface DeskToastProps {
  message: string | null;
}

export function DeskToast({ message }: DeskToastProps) {
  if (!message) return null;
  return (
    <div className="desk-toast" role="status" aria-live="polite">
      <span className="desk-toast-dot" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
