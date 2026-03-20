import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/client";

export default function useInfinitePosts() {
  return useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: ({ pageParam = 1 }) => fetchPosts(pageParam, 5),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1
  });
}