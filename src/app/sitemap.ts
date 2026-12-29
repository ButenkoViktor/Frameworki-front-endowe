import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/api";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    { url: siteUrl },
    { url: `${siteUrl}/posts` },
    { url: `${siteUrl}/about` },
    ...posts.map((post) => ({
      url: `${siteUrl}/posts/${post.id}`,
    })),
  ];
}