import { getPostsWithAuthors } from "@/lib/api";
import PostGrid from "@/components/PostGrid";

type Props = {
  author?: string;
  q?: string;
};

export default async function PostResults({ author, q }: Props) {
  let posts = await getPostsWithAuthors();

  if (author) {
    const authorId = Number(author);
    posts = posts.filter((p) => p.userId === authorId);
  }

  if (q) {
    const needle = q.toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.body.toLowerCase().includes(needle)
    );
  }

  return (
    <>
      <p>Znaleziono: {posts.length}</p>
      <PostGrid posts={posts} />
    </>
  );
}