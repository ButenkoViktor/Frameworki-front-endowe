import Image from "next/image";
import Link from "next/link";
import { getCoverUrl, type PostWithAuthor } from "@/lib/api";
import styles from "./PostCard.module.css";

function excerpt(body: string, max = 100): string {
  if (body.length <= max) return body;
  return body.slice(0, max) + "…";
}

export default function PostCard({ post }: { post: PostWithAuthor }) {
  return (
    <article className={styles.card}>
      <Image
        src={getCoverUrl(post.id)}
        width={800}
        height={400}
        alt=""
        sizes="(max-width: 640px) 100vw, 300px"
        className={styles.image}
      />

      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </h2>

        <p>{excerpt(post.body)}</p>

        <p className={styles.meta}>{post.author.name}</p>
      </div>
    </article>
  );
}