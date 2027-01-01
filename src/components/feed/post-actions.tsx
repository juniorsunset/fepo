"use client";

import { useState } from "react";
import { formatCount } from "@/lib/format";
import type { PostStats } from "@/types/social";

export function PostActions({ stats }: { stats: PostStats }) {
  const [liked, setLiked] = useState(false);
  const [reposted, setReposted] = useState(false);

  return (
    <div className="mt-3 flex flex-wrap items-center gap-1 text-sm text-muted">
      <ActionButton label="Yanıtla" shortLabel="Yanıt" count={stats.replies} />
      <ActionButton
        label="Yeniden paylaş"
        shortLabel="Paylaş"
        count={stats.reposts + (reposted ? 1 : 0)}
        active={reposted}
        onClick={() => setReposted((value) => !value)}
      />
      <ActionButton
        label="Beğen"
        shortLabel="Beğen"
        count={stats.likes + (liked ? 1 : 0)}
        active={liked}
        onClick={() => setLiked((value) => !value)}
      />
    </div>
  );
}

function ActionButton({
  label,
  shortLabel,
  count,
  active = false,
  onClick,
}: {
  label: string;
  shortLabel: string;
  count: number;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs transition hover:bg-paper sm:px-3 sm:text-sm ${
        active ? "text-navy" : "text-muted"
      }`}
    >
      <span className="sm:hidden">{shortLabel}</span>
      <span className="hidden sm:inline">{label}</span>
      <span className="tabular-nums">{formatCount(count)}</span>
    </button>
  );
}
