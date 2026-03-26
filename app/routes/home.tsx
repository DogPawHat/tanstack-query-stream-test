import {
  dehydrate,
  HydrationBoundary,
  useQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
import * as React from "react";
import { useLoaderData } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import { getQueryClient } from "~/utils/query-client.js";

import { postsQueryOptions } from "~/querys/posts";

import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "TanStack Query Demo" },
    { name: "description", content: "TanStack Query streaming test" },
  ];
}

export async function loader() {
  const queryClient = getQueryClient();

  queryClient.prefetchQuery(postsQueryOptions);

  return { dehydratedState: dehydrate(queryClient) };
}

export default function Home() {
  const { dehydratedState } = useLoaderData<typeof loader>();

  return (
    <HydrationBoundary state={dehydratedState}>
      <HomeWithPosts />
    </HydrationBoundary>
  );
}

function HomeWithPosts() {
  const { refetch, isFetching } = useQuery(postsQueryOptions);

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

      <ErrorBoundary
        fallbackRender={({ error }) => (
          <p className="text-red-600">Error: {(error as Error).message}</p>
        )}
      >
        <React.Suspense
          fallback={<p className="text-gray-500">Loading posts…</p>}
        >
          <PostsList />
        </React.Suspense>
      </ErrorBoundary>
    </main>
  );
}

function PostsList() {
  const { data } = useSuspenseQuery({
    ...postsQueryOptions,
  });

  return (
    <ul className="space-y-4">
      {data.map((post) => (
        <li key={post.id} className="border rounded-lg p-4">
          <p className="text-xs text-gray-400 mb-1">#{post.id}</p>
          <h2 className="font-semibold capitalize mb-1">{post.title}</h2>
          <p className="text-sm text-gray-600">{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
