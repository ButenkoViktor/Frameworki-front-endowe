"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "lab06-favorite-posts";

function readFavorites(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as number[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function FavoriteButton({ postId }: { postId: number }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const ids = readFavorites();
    setIsFavorite(ids.includes(postId));
  }, [postId]);

  function toggle() {
    const ids = readFavorites();
    const next = ids.includes(postId)
      ? ids.filter((id) => id !== postId)
      : [...ids, postId];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setIsFavorite(next.includes(postId));
  }

  return (
    <button
      type="button"
      className="btn"
      aria-pressed={isFavorite}
      onClick={toggle}
    >
      {isFavorite ? "★ W ulubionych" : "☆ Dodaj do ulubionych"}
    </button>
  );
}