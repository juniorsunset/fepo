import type { Metadata } from "next";
import { PostCard } from "@/components/feed/post-card";
import { PageHeading } from "@/components/layout/page-heading";
import { listPostsByTopic, listTopics } from "@/data/repository";

export const metadata: Metadata = {
  title: "Keşfet",
};

export default function DiscoverPage() {
  const topics = listTopics();

  return (
    <>
      <PageHeading
        title="Keşfet"
        description="Gündemi konu başlıklarına göre tara."
      />
      <div className="flex flex-wrap gap-2 border-b border-line px-4 py-4 sm:px-5">
        {topics.map((topic) => (
          <a
            key={topic.slug}
            href={`#${topic.slug}`}
            className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink hover:border-navy/30"
          >
            {topic.label}
          </a>
        ))}
      </div>
      {topics.map((topic) => {
        const topicPosts = listPostsByTopic(topic.slug);
        return (
          <section key={topic.slug} id={topic.slug} className="scroll-mt-20">
            <div className="border-b border-line bg-paper/70 px-4 py-3 sm:px-5">
              <h2 className="text-sm font-semibold">{topic.label}</h2>
              <p className="text-xs text-muted">{topic.summary}</p>
            </div>
            {topicPosts.length === 0 ? (
              <p className="px-4 py-6 text-sm text-muted sm:px-5">
                Bu başlıkta henüz gönderi yok.
              </p>
            ) : (
              topicPosts.map((post) => <PostCard key={post.id} post={post} />)
            )}
          </section>
        );
      })}
    </>
  );
}
