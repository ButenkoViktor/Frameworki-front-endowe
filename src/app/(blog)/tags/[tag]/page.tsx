import type { Metadata } from "next";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return {
    title: `Tag: ${decoded}`,
    description: `Wpisy oznaczone tagiem „${decoded}".`,
    openGraph: {
      title: `Tag: ${decoded}`,
      description: `Wpisy oznaczone tagiem „${decoded}".`,
    },
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = await getPostsByTag(decodeURIComponent(tag));

  return (
    <>
      <h1>Tag: {decodeURIComponent(tag)}</h1>
      <PostGrid posts={posts} />
    </>
  );
}