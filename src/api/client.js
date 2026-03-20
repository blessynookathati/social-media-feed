const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function fetchPosts(page = 1, limit = 5) {
  const postsRes = await fetch(`${API_BASE_URL}/posts?_page=${page}&_limit=${limit}`);
  const posts = await postsRes.json();

  const usersRes = await fetch(`${API_BASE_URL}/users`);
  const users = await usersRes.json();

  const merged = posts.map((post) => ({
    ...post,
    user: users.find((u) => Number(u.id) === Number(post.userId))
  }));

  return {
    data: merged,
    nextPage: posts.length === limit ? page + 1 : null
  };
}

export async function fetchUserPosts(userId) {
  const postsRes = await fetch(`${API_BASE_URL}/posts?userId=${userId}`);
  const posts = await postsRes.json();

  const usersRes = await fetch(`${API_BASE_URL}/users`);
  const users = await usersRes.json();

  return posts.map((post) => ({
    ...post,
    user: users.find((u) => Number(u.id) === Number(post.userId))
  }));
}

export async function updateLike(post) {
  const res = await fetch(`${API_BASE_URL}/posts/${post.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      isLiked: !post.isLiked,
      likes: post.isLiked ? post.likes - 1 : post.likes + 1
    })
  });

  if (!res.ok) {
    throw new Error("Failed to update like");
  }

  return res.json();
}

export async function createPost(newPost) {
  const res = await fetch(`${API_BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newPost)
  });

  if (!res.ok) {
    throw new Error("Failed to create post");
  }

  return res.json();
}

export async function fetchUser(userId) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }
  return res.json();
}