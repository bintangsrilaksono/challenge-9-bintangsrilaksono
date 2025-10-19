// src/components/FavoriteButton.tsx
"use client";

import { useEffect, useState } from "react";

export default function FavoriteButton({
  movieId,
  className = "",
}: {
  movieId: number;
  className?: string;
}) {
  const key = "favorites";
  const [fav, setFav] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      const ids: number[] = raw ? JSON.parse(raw) : [];
      setFav(ids.includes(movieId));
    } catch {}
  }, [movieId]);

  const toggle = () => {
    try {
      const raw = localStorage.getItem(key);
      const ids: number[] = raw ? JSON.parse(raw) : [];
      let next = ids;
      if (ids.includes(movieId)) {
        next = ids.filter((x) => x !== movieId);
        setFav(false);
      } else {
        next = [...ids, movieId];
        setFav(true);
      }
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={fav ? "Remove from favorites" : "Add to favorites"}
      className={`h-[44px] w-[44px] rounded-full ring-1 ring-white/15 bg-white/10 hover:bg-white/15 grid place-items-center transition ${className}`}
    >
      {/* ikon hati – merah ketika aktif */}
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${fav ? "fill-[#E11D48]" : "fill-white/70"}`}
      >
        <path d="M12 21s-6.716-4.073-9.35-7.338C.63 11.198 1.06 7.9 3.7 6.37c2.1-1.23 4.67-.52 6.3 1.13 1.63-1.65 4.2-2.36 6.3-1.13 2.64 1.53 3.07 4.83 1.05 7.29C18.716 16.927 12 21 12 21z" />
      </svg>
    </button>
  );
}
