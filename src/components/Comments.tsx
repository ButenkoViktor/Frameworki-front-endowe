import { getComments } from "@/lib/api";

export function CommentsSkeleton() {
  return <p>Ładowanie komentarzy…</p>;
}

export default async function Comments({ postId }: { postId: number }) {
  const comments = await getComments(postId);

  return (
    <section>
      <h2>Komentarze</h2>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id}>
            <strong>{comment.email}</strong>
            <p>{comment.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}