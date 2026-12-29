import Link from "next/link";
import { getPostsWithAuthors } from "@/lib/api";
import PostGrid from "@/components/PostGrid";

export default async function HomePage() {
  const posts = await getPostsWithAuthors();
  const latest = [...posts].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <>
      <div className="hero">
        <h1 className="pageTitle">Blogownik</h1>
        <Link href="/posts" className="btn btn-primary">
          Wpisy
        </Link>
      </div>
      <PostGrid posts={latest} />
    </>
  );
}