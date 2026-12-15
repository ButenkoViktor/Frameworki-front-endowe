import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoverUrl, getPostBySlug } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: getCoverUrl(post.slug) }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  if (slug === "test-error") throw new Error("Testowy błąd");
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="post-article">
      <h1>{post.title}</h1>
      <p className="post-meta">
        {post.author} · <time dateTime={post.date}>{post.date}</time>
      </p>
      <Image
        src={getCoverUrl(post.slug)}
        width={800}
        height={400}
        alt=""
        priority
        className="post-cover"
      />
      {post.content.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <p>
        <Link href="/posts">← Wszystkie wpisy</Link>
      </p>
    </article>
  );
}