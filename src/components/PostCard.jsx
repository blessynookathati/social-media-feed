import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateLike } from "../api/client";
import Avatar from "./Avatar";
import LikeButton from "./LikeButton";

export default function PostCard({ post }) {
  const queryClient = useQueryClient();

  if (post.caption === "TRIGGER_ERROR") {
    throw new Error("Simulated rendering error");
  }

  const mutation = useMutation({
    mutationFn: updateLike,
    onMutate: async (oldPost) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousData = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (data) => {
        if (!data) return data;

        return {
          ...data,
          pages: data.pages.map((page) => ({
            ...page,
            data: page.data.map((p) =>
              p.id === oldPost.id
                ? {
                    ...p,
                    isLiked: !p.isLiked,
                    likes: p.isLiked ? p.likes - 1 : p.likes + 1
                  }
                : p
            )
          }))
        };
      });

      return { previousData };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["posts"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });

  return (
    <div className="bg-white rounded-xl shadow p-4 mb-4">
      <div className="mb-4">
        <Avatar user={post.user} />
      </div>

      <img
        src={post.imageUrl}
        alt={post.caption}
        className="w-full h-80 object-cover rounded-lg mb-4"
      />

      <p className="mb-3 text-gray-800">{post.caption}</p>

      <LikeButton
        isLiked={post.isLiked}
        likes={post.likes}
        onClick={() => mutation.mutate(post)}
        disabled={mutation.isPending}
      />
    </div>
  );
}