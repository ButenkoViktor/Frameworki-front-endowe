import Link from "next/link";
import { getAllTags } from "@/lib/posts";
import styles from "./layout.module.css";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const tags = await getAllTags();

  return (
    <div className={styles.grid}>
      <div className={styles.main}>{children}</div>
      <aside className={styles.aside}>
        <h2 className={styles.asideTitle}>Tagi</h2>
        <ul className={styles.tagList}>
          {tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${encodeURIComponent(tag)}`}>{tag}</Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}