import { type Post } from "@/lib/posts";
import PostCard from "./PostCard";
import styles from "./PostGrid.module.css";

export default function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className={styles.grid}>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
