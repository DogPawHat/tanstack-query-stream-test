import { queryOptions } from "@tanstack/react-query";

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10",
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  await new Promise((resolve) => setTimeout(resolve, 500));
  return res.json();
}

export const postsQueryOptions = queryOptions({
  queryKey: ["posts"] as const,
  queryFn: fetchPosts,
});
