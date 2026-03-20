import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import { fetchUser, fetchUserPosts } from "../api/client";
import PostCard from "../components/PostCard";
import ErrorBoundary from "../components/ErrorBoundary";

export default function ProfilePage() {
  const { userId } = useParams();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId)
  });

  const { data: posts = [], isLoading: postsLoading } = useQuery({
    queryKey: ["user-posts", userId],
    queryFn: () => fetchUserPosts(userId)
  });

  if (userLoading || postsLoading) {
    return <div>Loading profile...</div>;
  }

  return (
    <div>
      <Link to="/" className="text-blue-600 font-medium mb-4 inline-block">
        ← Back to Feed
      </Link>

      <div className="bg-white rounded-xl shadow p-4 mb-6">
        <div className="flex items-center gap-4">
          <img
            src={user.avatarUrl}
            alt={user.username}
            className="w-16 h-16 rounded-full"
          />
          <div>
            <h1 className="text-2xl font-bold">{user.username}</h1>
            <p className="text-gray-500">User ID: {user.id}</p>
          </div>
        </div>
      </div>

      {posts.map((post) => (
        <ErrorBoundary key={post.id}>
          <PostCard post={post} />
        </ErrorBoundary>
      ))}
    </div>
  );
}