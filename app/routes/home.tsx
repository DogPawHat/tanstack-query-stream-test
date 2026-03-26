import { queryOptions, useQuery } from "@tanstack/react-query";
import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "TanStack Query Demo" },
    { name: "description", content: "TanStack Query streaming test" },
  ];
}

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

const postsQueryOptions = queryOptions({
  queryKey: ["posts"] as const,
  queryFn: fetchPosts,
});

export default function Home() {
  const { data, isPending, isError, error, refetch, isFetching } = useQuery(postsQueryOptions);

  return (
    <main className="container mx-auto p-8 max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">TanStack Query Demo</h1>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isFetching ? "Refetching…" : "Refetch"}
        </button>
      </div>

      {isPending && <p className="text-gray-500">Loading posts…</p>}

      {isError && <p className="text-red-600">Error: {error.message}</p>}

      {data && (
        <ul className="space-y-4">
          {data.map((post) => (
            <li key={post.id} className="border rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">#{post.id}</p>
              <h2 className="font-semibold capitalize mb-1">{post.title}</h2>
              <p className="text-sm text-gray-600">{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
