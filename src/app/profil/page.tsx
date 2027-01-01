import type { Metadata } from "next";
import { PostCard } from "@/components/feed/post-card";
import { ProfileHeader } from "@/components/profile/profile-header";
import { getCurrentUser, listPostsByAuthor } from "@/data/repository";

export const metadata: Metadata = {
  title: "Profil",
};

export default function CurrentProfilePage() {
  const user = getCurrentUser();
  const posts = listPostsByAuthor(user.id);

  return (
    <>
      <ProfileHeader author={user} isCurrentUser />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}
