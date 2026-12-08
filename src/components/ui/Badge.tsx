export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2.5 py-0.5 rounded-full bg-surface-low border border-outline-variant font-mono text-mono-sm text-on-surface-variant">
      {children}
    </span>
  );
}
