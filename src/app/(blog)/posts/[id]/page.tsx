import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Comments, { CommentsSkeleton } from "@/components/Comments";
import { getCoverUrl, getPostWithAuthor, getPosts } from "@/lib/api";
import FavoriteButton from "@/components/FavoriteButton";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  try {
    const posts = await getPosts();
    return posts.slice(0, 12).map((post) => ({
      id: String(post.id),
    }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) return {};

  const post = await getPostWithAuthor(n);
  if (!post) return {};

  const description =
    post.body.length > 100 ? post.body.slice(0, 100) + "…" : post.body;

  return {
    title: post.title,
    description,
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;

  if (id === "test-error") throw new Error("Testowy błąd");

  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) notFound();

  const post = await getPostWithAuthor(n);
  if (!post) notFound();

  return (
    <article className="post-article">
      <h1>{post.title}</h1>
      <p className="post-meta">
        {post.author.name} · {post.author.company.name}
        <FavoriteButton postId={post.id} />
      </p>

      <Image
        src={getCoverUrl(post.id)}
        width={800}
        height={400}
        alt=""
        priority
        className="post-cover"
      />

      <p>{post.body}</p>

      <Suspense fallback={<CommentsSkeleton />}>
        <Comments postId={post.id} />
      </Suspense>

      <p>
        <Link href="/posts">← Wszystkie wpisy</Link>
      </p>
    </article>
  );
}