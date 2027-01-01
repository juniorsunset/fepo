"use client";

import { useState } from "react";
import { Composer } from "@/components/feed/composer";
import { PostCard } from "@/components/feed/post-card";
import type { Author, Post } from "@/types/social";

export function HomeFeed({
  user,
  initialPosts,
}: {
  user: Author;
  initialPosts: Post[];
}) {
  const [posts, setPosts] = useState(initialPosts);

  return (
    <section aria-label="Ana akış">
      <Composer
        user={user}
        onPublish={(post) => setPosts((current) => [post, ...current])}
      />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}
