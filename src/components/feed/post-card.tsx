import Link from "next/link";
import { MediaPlaceholder } from "@/components/feed/media-placeholder";
import { PostActions } from "@/components/feed/post-actions";
import { Avatar } from "@/components/ui/avatar";
import { getAuthorById } from "@/data/repository";
import { authorKindLabel, formatPostTime } from "@/lib/format";
import type { Post } from "@/types/social";

export function PostCard({
  post,
  href,
}: {
  post: Post;
  href?: string;
}) {
  const author = getAuthorById(post.authorId);
  if (!author) return null;

  const profileHref = `/profil/${author.handle}`;
  const postHref = href ?? `/gonderi/${post.id}`;

  return (
    <article className="border-b border-line px-4 py-4 sm:px-5">
      <div className="flex gap-3">
        <Link href={profileHref} className="mt-0.5" aria-label={`${author.name} profili`}>
          <Avatar name={author.name} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <Link href={profileHref} className="font-semibold text-ink hover:underline">
              {author.name}
            </Link>
            <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-muted">
              {authorKindLabel(author.kind)}
            </span>
            <Link href={profileHref} className="text-muted hover:underline">
              @{author.handle}
            </Link>
            <span className="text-muted">·</span>
            <Link href={postHref} className="text-muted hover:underline">
              <time dateTime={post.createdAt}>{formatPostTime(post.createdAt)}</time>
            </Link>
          </div>
          <Link href={postHref} className="mt-2 block text-[15px] leading-6 text-ink">
            {post.text}
          </Link>
          {post.media ? <MediaPlaceholder media={post.media} /> : null}
          <PostActions stats={post.stats} />
        </div>
      </div>
    </article>
  );
}
