import InfiniteScroll from "react-infinite-scroll-component";
import { FixedSizeList as List } from "react-window";
import useInfinitePosts from "../hooks/useInfinitePosts";
import PostCard from "./PostCard";
import PostSkeleton from "./PostSkeleton";
import ErrorBoundary from "./ErrorBoundary";

export default function Feed() {
  const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage } =
    useInfinitePosts();

  if (isLoading) {
    return (
      <div>
        <PostSkeleton />
        <PostSkeleton />
        <PostSkeleton />
      </div>
    );
  }

  const posts = data?.pages.flatMap((page) => page.data) || [];

  const Row = ({ index, style }) => {
    const post = posts[index];

    return (
      <div style={style} className="px-1">
        <ErrorBoundary>
          <PostCard post={post} />
        </ErrorBoundary>
      </div>
    );
  };

  return (
    <InfiniteScroll
      dataLength={posts.length}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      loader={<PostSkeleton />}
    >
      <List
        height={700}
        itemCount={posts.length}
        itemSize={520}
        width={"100%"}
      >
        {Row}
      </List>

      {isFetchingNextPage && <PostSkeleton />}
    </InfiniteScroll>
  );
}