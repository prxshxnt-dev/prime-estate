export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border py-16 text-center">
      <p className="font-medium">{title}</p>{hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}
