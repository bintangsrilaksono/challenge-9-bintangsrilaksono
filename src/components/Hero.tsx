"use client";

import Link from "next/link";
import Image from "next/image";
import { type Movie } from "@/lib/movies";

type Props = { movie: Movie };

export default function Hero({ movie }: Props) {
  // backdrop prioritas, fallback poster, terakhir /next.svg
  const bg = movie.backdropUrl || movie.posterUrl || "/next.svg";

  async function openTrailer() {
    try {
      const r = await fetch(`/api/trailer?id=${movie.id}`, {
        cache: "no-store",
      });
      const { key } = await r.json();
      if (key) window.open(`https://www.youtube.com/watch?v=${key}`, "_blank");
    } catch {}
  }

  return (
    /**
     * -mt-[90px] = nempel ke header (tinggi header ~90px)
     * Hindari translate-y supaya tidak terjadi jump/hydration mismatch.
     */
    <section className="relative h-[810px] -mt-[160px]">
      <Image
        src={bg}
        alt={movie.title}
        fill
        className="object-cover"
        // Tanpa ubah next.config: pakai loader yang mengembalikan src apa adanya
        loader={({ src }) => src}
        unoptimized
        priority
      />

      {/* Overlay gradasi ala Figma: gelap → sedikit lighten → gelap di bawah */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-[#0A0D12] pointer-events-none" />

      {/* Konten */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-[44px] pt-[150px] md:pt-[170px] text-white">
        <p className="text-xs text-white/60">{movie.year ?? ""} • Popular</p>

        <h1 className="mt-3 text-[44px] md:text-[56px] font-semibold tracking-tight">
          {movie.title}
        </h1>

        <p className="mt-4 max-w-[600px] text-sm leading-6 text-white/80">
          {movie.overview || "No overview."}
        </p>

        {/* Tombol persis ukuran Figma: 230×52 */}
        <div className="mt-8 flex items-center gap-4">
          {/* Primary */}
          <button
            onClick={openTrailer}
            className="h-[52px] w-[230px] cursor-pointer rounded-full
                       bg-[#961200] text-white font-semibold
                       shadow-[0_8px_24px_rgba(244,63,94,.35)]
                       hover:bg-[#b31717] transition-colors
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50
                       flex items-center justify-center gap-3"
            aria-label={`Open trailer for ${movie.title}`}
          >
            <span>Watch Trailer</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 ring-1 ring-white/20">
              ▶
            </span>
          </button>

          {/* Secondary */}
          <Link
            href={`/movies/${movie.id}`}
            className="h-[52px] w-[230px] cursor-pointer rounded-full
                       bg-white/10 hover:bg-white/15
                       ring-1 ring-[#181D27] backdrop-blur
                       text-white font-medium
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40
                       flex items-center justify-center transition-colors"
          >
            See Detail
          </Link>
        </div>
      </div>
    </section>
  );
}
