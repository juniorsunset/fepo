export type AuthorKind = "haber" | "kulup" | "taraftar";

export type MediaTone = "stadium" | "pitch" | "crowd" | "training" | "city";

export interface Author {
  id: string;
  handle: string;
  name: string;
  bio: string;
  kind: AuthorKind;
  followers: number;
  following: number;
  joined: string;
  location: string;
}

export interface MediaPlaceholder {
  tone: MediaTone;
  label: string;
}

export interface PostStats {
  replies: number;
  reposts: number;
  likes: number;
}

export interface Post {
  id: string;
  authorId: string;
  createdAt: string;
  text: string;
  topic?: string;
  media?: MediaPlaceholder;
  stats: PostStats;
}

export interface Topic {
  slug: string;
  label: string;
  summary: string;
}

export interface Reply {
  id: string;
  postId: string;
  authorId: string;
  createdAt: string;
  text: string;
}
