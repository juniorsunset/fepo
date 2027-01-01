import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/feed/post-card";
import { ProfileHeader } from "@/components/profile/profile-header";
import {
  getAuthorByHandle,
  getCurrentUser,
  listAuthors,
  listPostsByAuthor,
} from "@/data/repository";

export function generateStaticParams() {
  return listAuthors().map((author) => ({ handle: author.handle }));
}

export async function generateMetadata({
  params,
}: PageProps<"/profil/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const author = getAuthorByHandle(handle);
  return { title: author ? author.name : "Profil" };
}

export default function AuthorProfilePage({
  params,
}: PageProps<"/profil/[handle]">) {
  return (
    <Suspense
      fallback={
        <p className="px-4 py-8 text-sm text-muted sm:px-5">Profil yükleniyor…</p>
      }
    >
      <AuthorProfile params={params} />
    </Suspense>
  );
}

async function AuthorProfile({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const author = getAuthorByHandle(handle);
  if (!author) notFound();

  const posts = listPostsByAuthor(author.id);
  const isCurrentUser = author.id === getCurrentUser().id;

  return (
    <>
      <ProfileHeader author={author} isCurrentUser={isCurrentUser} />
      {posts.length === 0 ? (
        <p className="px-4 py-8 text-sm text-muted sm:px-5">
          Bu hesap henüz gönderi paylaşmadı.
        </p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </>
  );
}
