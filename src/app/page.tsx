import { HomeFeed } from "@/components/feed/home-feed";
import { PageHeading } from "@/components/layout/page-heading";
import { getCurrentUser, listFeedPosts } from "@/data/repository";

export default function HomePage() {
  return (
    <>
      <PageHeading
        title="Ana Sayfa"
        description="Kulüp haberleri ve taraftar paylaşımları aynı akışta."
      />
      <HomeFeed user={getCurrentUser()} initialPosts={listFeedPosts()} />
    </>
  );
}
