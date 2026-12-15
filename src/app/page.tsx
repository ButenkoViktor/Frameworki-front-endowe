import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";

export default async function HomePage() {
  return (
    <>
      <div className="hero">
        <h1 className="pageTitle">Blogownik</h1>
        <Link href="/posts" className="btn btn-primary">
          Wpisy
        </Link>
      </div>
      <PostGrid posts={(await getAllPosts()).slice(0, 3)} />
    </>
  );
}