import { demoDelay } from "./demo-delay";

const API_BASE = "https://jsonplaceholder.typicode.com";

export type ApiPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type ApiUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: { name: string };
};

export type ApiComment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export type PostWithAuthor = ApiPost & { author: ApiUser };

async function fetchJson<T>(
  path: string,
  revalidate: number | false = 3600
): Promise<T> {
  await demoDelay();

  const res = await fetch(`${API_BASE}${path}`, {
    next: { revalidate },
  });
  if (!res.ok) {
    throw new Error(`API ${path}: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export async function getUsers(): Promise<ApiUser[]> {
  return fetchJson<ApiUser[]>("/users");
}

export async function getPosts(): Promise<ApiPost[]> {
  return fetchJson<ApiPost[]>("/posts");
}

export async function getPostsWithAuthors(): Promise<PostWithAuthor[]> {
  const [posts, users] = await Promise.all([getPosts(), getUsers()]);
  const byId = new Map(users.map((u) => [u.id, u]));

  return posts.map((post) => ({
    ...post,
    author: byId.get(post.userId)!,
  }));
}

export async function getPostWithAuthor(id: number): Promise<PostWithAuthor | null> {
  const res = await fetch(`${API_BASE}/posts/${id}`, {
    next: { revalidate: 3600 },
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`API /posts/${id}: ${res.status} ${res.statusText}`);
  }

  const post = (await res.json()) as ApiPost;
  const author = await fetchJson<ApiUser>(`/users/${post.userId}`);
  return { ...post, author };
}
/*
Zadanie 6 – eksperymenty z cache 
Statyczność: strony i dane z API są buforowane — szybszy build i odpowiedzi, mniej zapytań.
Dynamiczność: świeże dane przy każdym żądaniu, ale trasa nie jest w pełni pre-renderowana. 
no-store wybrałbym dla danych osobistych, często zmiennych
*/
export async function getComments(postId: number): Promise<ApiComment[]> {
  return fetchJson<ApiComment[]>(`/comments?postId=${postId}`, 60);
}

export function getCoverUrl(id: number): string {
  return `https://picsum.photos/seed/post-${id}/800/400`;
}