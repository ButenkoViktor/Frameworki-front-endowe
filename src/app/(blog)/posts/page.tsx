import type { Metadata } from "next";
import { Suspense } from "react";
import PostSearch from "@/components/PostSearch";
import PostResults from "@/components/PostResults";
import PostGridSkeleton from "@/components/PostGridSkeleton";
import RefreshPostsButton from "@/components/RefreshPostsButton";

export const metadata: Metadata = {
  title: "Wpisy",
  openGraph: {
    title: "Wpisy",
    description: "Wszystkie wpisy na Blogowniku.",
  },
};

type Props = {
  searchParams: Promise<{ author?: string; q?: string }>;
};

export default async function PostsPage({ searchParams }: Props) {
  const { author, q } = await searchParams;
  const key = `${author ?? ""}|${q ?? ""}`;

  return (
    <>
      <h1>Wpisy</h1>
       <RefreshPostsButton />
      <Suspense fallback={<p>Ładowanie wyszukiwania…</p>}>
        <PostSearch />
      </Suspense>

      <Suspense key={key} fallback={<PostGridSkeleton />}>
        <PostResults author={author} q={q} />
      </Suspense>
    </>
  );
}