import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags } from "@/lib/posts";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const tags = await getAllTags();

  return [
    { url: siteUrl },
    { url: `${siteUrl}/posts` },
    { url: `${siteUrl}/about` },
    ...posts.map((post) => ({
      url: `${siteUrl}/posts/${post.slug}`,
      lastModified: post.date,
    })),
    ...tags.map((tag) => ({
      url: `${siteUrl}/tags/${encodeURIComponent(tag)}`,
    })),
  ];
}