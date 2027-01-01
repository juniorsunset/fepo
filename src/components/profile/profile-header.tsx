import { Avatar } from "@/components/ui/avatar";
import { authorKindLabel, formatCount } from "@/lib/format";
import type { Author } from "@/types/social";

export function ProfileHeader({
  author,
  isCurrentUser = false,
}: {
  author: Author;
  isCurrentUser?: boolean;
}) {
  return (
    <header className="border-b border-line px-4 py-5 sm:px-5">
      <div className="flex items-start gap-4">
        <Avatar name={author.name} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight">{author.name}</h1>
            <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-muted">
              {authorKindLabel(author.kind)}
            </span>
          </div>
          <p className="text-sm text-muted">@{author.handle}</p>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-6">{author.bio}</p>
      <p className="mt-3 text-sm text-muted">
        {author.location} · Katılım {author.joined}
      </p>
      <dl className="mt-4 flex gap-5 text-sm">
        <div>
          <dt className="sr-only">Takip edilen</dt>
          <dd>
            <span className="font-semibold text-ink">{formatCount(author.following)}</span>{" "}
            <span className="text-muted">takip</span>
          </dd>
        </div>
        <div>
          <dt className="sr-only">Takipçi</dt>
          <dd>
            <span className="font-semibold text-ink">{formatCount(author.followers)}</span>{" "}
            <span className="text-muted">takipçi</span>
          </dd>
        </div>
      </dl>
      {isCurrentUser ? (
        <p className="mt-4 text-xs text-muted">
          Bu, giriş sistemi gelene kadar kullanılan örnek profil.
        </p>
      ) : null}
    </header>
  );
}
