import {
  authors,
  currentUserId,
  posts,
  replies,
  topics,
} from "@/data/mock";
import type { Author, Post, Reply, Topic } from "@/types/social";

/**
 * Read helpers for the current mock-data version.
 * Swap the bodies for API/database calls later without changing UI components.
 */

export function getCurrentUser(): Author {
  const user = getAuthorById(currentUserId);
  if (!user) {
    throw new Error("Current user is missing from mock data.");
  }
  return user;
}

export function listAuthors(): Author[] {
  return authors;
}

export function getAuthorById(id: string): Author | undefined {
  return authors.find((author) => author.id === id);
}

export function getAuthorByHandle(handle: string): Author | undefined {
  return authors.find((author) => author.handle === handle);
}

export function listFeedPosts(): Post[] {
  return [...posts].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function listPostsByAuthor(authorId: string): Post[] {
  return listFeedPosts().filter((post) => post.authorId === authorId);
}

export function listPostsByTopic(topic: string): Post[] {
  return listFeedPosts().filter((post) => post.topic === topic);
}

export function listTopics(): Topic[] {
  return topics;
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}

export function listReplies(postId: string): Reply[] {
  return replies
    .filter((reply) => reply.postId === postId)
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
}

export function listSuggestedAuthors(limit = 3): Author[] {
  return authors
    .filter((author) => author.id !== currentUserId)
    .slice(0, limit);
}
