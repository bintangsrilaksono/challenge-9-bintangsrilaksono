"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Movie } from "@/lib/movies";

function RatingBottom({ rating }: { rating?: number }) {
  if (rating == null) return null;
  return (
    <span className="absolute left-3 bottom-3 rounded-md bg-black/70 px-1.5 py-0.5 text-[11px] leading-none flex items-center gap-1">
      {/* bintang kuning */}
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="h-[12px] w-[12px] fill-[#FFC107]"
      >
        <path d="M10 15.27 16.18 18l-1.64-7.03L20 6.9l-7.19-.61L10 0 7.19 6.29 0 6.9l5.46 4.07L3.82 18 10 15.27z" />
      </svg>
      <span className="text-white/90">{rating.toFixed(1)}/10</span>
    </span>
  );
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const [open, setOpen] = useState(false);
  const [yt, setYt] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function openTrailer() {
    setLoading(true);
    try {
      const r = await fetch(`/api/trailer?id=${movie.id}`);
      const data = await r.json();
      setYt(data?.key ?? null);
      setOpen(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Bungkus lebar tetap biar semua kartu konsisten */}
      <div className="w-[216px]">
        {/* Poster: klik untuk trailer */}
        <button
          onClick={openTrailer}
          disabled={loading}
          className="group text-left cursor-pointer block w-full"
          aria-label={`Open trailer for ${movie.title}`}
        >
          <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl ring-1 ring-white/10 bg-neutral-900">
            <Image
              src={movie.posterUrl || "/next.svg"}
              alt={movie.title}
              fill
              unoptimized
              className="object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <RatingBottom rating={movie.voteAverage} />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-white/25" />
          </div>
        </button>

        {/* Judul: klik ke halaman detail */}
        <p className="mt-2 text-sm font-medium line-clamp-1">
          <Link href={`/movies/${movie.id}`} className="hover:underline">
            {movie.title}
          </Link>
        </p>
      </div>

      {/* Modal trailer */}
      {open && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {yt ? (
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${yt}?autoplay=1&rel=0`}
                title={`${movie.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/70">
                Trailer not found
              </div>
            )}
          </div>
          <button
            className="absolute top-4 right-4 rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-sm"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
