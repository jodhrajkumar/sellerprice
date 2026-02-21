export function AdPlaceholder({ id, className = '', label = 'Advertisement' }) {
  return (
    <div
      id={id}
      data-testid={`ad-slot-${id}`}
      className={`border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg flex items-center justify-center text-xs text-muted-foreground bg-slate-50 dark:bg-slate-900/50 select-none ${className}`}
    >
      <span className="opacity-50">{label}</span>
    </div>
  );
}
