"use client";

import { useTransition } from "react";
import { refreshPosts } from "@/app/(blog)/posts/actions";

export default function RefreshPostsButton() {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className="btn"
      disabled={pending}
      onClick={() => startTransition(() => refreshPosts())}
    >
      {pending ? "Odświeżanie…" : "Odśwież"}
    </button>
  );
}