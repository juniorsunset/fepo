"use client";

import { FormEvent, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import type { Author, Post } from "@/types/social";

const MAX_LENGTH = 420;

export function Composer({
  user,
  onPublish,
}: {
  user: Author;
  onPublish: (post: Post) => void;
}) {
  const [text, setText] = useState("");
  const remaining = MAX_LENGTH - text.length;
  const canPublish = text.trim().length > 0 && remaining >= 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canPublish) return;

    onPublish({
      id: `local-${Date.now()}`,
      authorId: user.id,
      createdAt: new Date().toISOString(),
      text: text.trim(),
      stats: { replies: 0, reposts: 0, likes: 0 },
    });
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="border-b border-line px-4 py-4 sm:px-5">
      <div className="flex gap-3">
        <Avatar name={user.name} />
        <div className="min-w-0 flex-1">
          <label htmlFor="composer" className="sr-only">
            Gönderi yaz
          </label>
          <textarea
            id="composer"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={MAX_LENGTH}
            rows={3}
            placeholder="Kulüp gündeminden ne paylaşmak istersin?"
            className="w-full resize-none bg-transparent text-[15px] leading-6 text-ink outline-none placeholder:text-muted"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-xs text-muted">
              Bu sürümde gönderiler yalnızca bu oturumda görünür.
            </p>
            <div className="flex items-center gap-3">
              <span
                className={`text-xs tabular-nums ${remaining < 40 ? "text-navy" : "text-muted"}`}
              >
                {remaining}
              </span>
              <button
                type="submit"
                disabled={!canPublish}
                className="rounded-full bg-navy px-4 py-2 text-sm font-medium text-white transition enabled:hover:bg-navy-soft disabled:cursor-not-allowed disabled:opacity-40"
              >
                Paylaş
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
