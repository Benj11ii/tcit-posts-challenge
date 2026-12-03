import type { NewPost, Post } from "./types";

const BASE = "/api/posts";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Error HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const postsApi = {
  getAll: () => request<Post[]>(BASE),
  create: (post: NewPost) =>
    request<Post>(BASE, { method: "POST", body: JSON.stringify(post) }),
  remove: (id: number) => request<Post>(`${BASE}/${id}`, { method: "DELETE" }),
};
