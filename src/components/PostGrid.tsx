import { type PostWithAuthor } from "@/lib/api";
import PostCard from "./PostCard";
import styles from "./PostGrid.module.css";

export default function PostGrid({ posts }: { posts: PostWithAuthor[] }) {
  return (
    <div className={styles.grid}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}