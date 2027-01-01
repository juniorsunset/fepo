import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { listSuggestedAuthors, listTopics } from "@/data/repository";
import { formatCount } from "@/lib/format";

export function RightRail() {
  const topics = listTopics();
  const suggestions = listSuggestedAuthors();

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-2xl border border-line bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Gündem</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {topics.map((topic) => (
            <li key={topic.slug}>
              <Link href={`/kesfet#${topic.slug}`} className="block hover:underline">
                <p className="text-sm font-medium text-ink">{topic.label}</p>
                <p className="text-xs leading-5 text-muted">{topic.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-line bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">Önerilen hesaplar</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {suggestions.map((author) => (
            <li key={author.id}>
              <Link href={`/profil/${author.handle}`} className="flex items-center gap-3">
                <Avatar name={author.name} size="sm" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-ink">
                    {author.name}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    @{author.handle} · {formatCount(author.followers)} takipçi
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="px-1 text-xs leading-5 text-muted">
        Bu sürüm örnek veriyle çalışır. Giriş, gerçek haber akışı ve kayıt henüz yok.
      </p>
    </div>
  );
}
