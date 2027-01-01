import Link from "next/link";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-white">
        F
        <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-yellow ring-2 ring-card" />
      </span>
      {compact ? (
        <span className="text-lg font-semibold tracking-tight text-ink">FePo</span>
      ) : (
        <span>
          <span className="block text-lg font-semibold tracking-tight text-ink">FePo</span>
          <span className="block text-xs text-muted">Taraftar alanı</span>
        </span>
      )}
    </Link>
  );
}
