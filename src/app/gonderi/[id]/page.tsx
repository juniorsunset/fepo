import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/feed/post-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Avatar } from "@/components/ui/avatar";
import {
  getAuthorById,
  getPostById,
  listFeedPosts,
  listReplies,
} from "@/data/repository";
import { formatPostTime } from "@/lib/format";

export function generateStaticParams() {
  return listFeedPosts().map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/gonderi/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = getPostById(id);
  return { title: post ? "Gönderi" : "Gönderi bulunamadı" };
}

export default function PostPage({ params }: PageProps<"/gonderi/[id]">) {
  return (
    <>
      <PageHeading title="Gönderi" />
      <Suspense
        fallback={
          <p className="px-4 py-8 text-sm text-muted sm:px-5">Gönderi yükleniyor…</p>
        }
      >
        <PostDetail params={params} />
      </Suspense>
    </>
  );
}

async function PostDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = getPostById(id);
  if (!post) notFound();

  const replies = listReplies(post.id);

  return (
    <>
      <PostCard post={post} href={`/gonderi/${post.id}`} />
      <section aria-label="Yanıtlar">
        <h2 className="border-b border-line px-4 py-3 text-sm font-semibold sm:px-5">
          Yanıtlar
        </h2>
        {replies.length === 0 ? (
          <p className="px-4 py-6 text-sm text-muted sm:px-5">
            Bu gönderiye henüz örnek yanıt yok.
          </p>
        ) : (
          replies.map((reply) => {
            const author = getAuthorById(reply.authorId);
            if (!author) return null;
            return (
              <article key={reply.id} className="border-b border-line px-4 py-4 sm:px-5">
                <div className="flex gap-3">
                  <Link href={`/profil/${author.handle}`}>
                    <Avatar name={author.name} size="sm" />
                  </Link>
                  <div>
                    <p className="text-sm">
                      <Link
                        href={`/profil/${author.handle}`}
                        className="font-semibold hover:underline"
                      >
                        {author.name}
                      </Link>{" "}
                      <span className="text-muted">
                        @{author.handle} · {formatPostTime(reply.createdAt)}
                      </span>
                    </p>
                    <p className="mt-1 text-[15px] leading-6">{reply.text}</p>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>
    </>
  );
}
