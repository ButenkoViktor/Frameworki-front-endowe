import Link from "next/link";
import { getUsers } from "@/lib/api";
import styles from "./layout.module.css";

export default async function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const users = await getUsers();

  return (
    <div className={styles.grid}>
      <div className={styles.main}>{children}</div>
      <aside className={styles.aside}>
        <h2 className={styles.asideTitle}>Autorzy</h2>
        <ul className={styles.tagList}>
          {users.map((user) => (
            <li key={user.id}>
              <Link href={`/posts?author=${user.id}`}>{user.name}</Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}