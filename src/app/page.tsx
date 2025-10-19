// src/app/page.tsx
import Hero from "@/components/Hero";
import MovieCard from "@/components/MovieCard";

import {
  trending as dummyTrending,
  newReleases as dummyNew,
} from "@/lib/movies";
import { getTrendingMovies, getNewReleases } from "@/lib/tmdb";
import type { Movie } from "@/lib/movies";

// revalidate SSG (1 jam)
export const revalidate = 3600;

export default async function HomePage() {
  let trending: Movie[] = dummyTrending;
  let newReleases: Movie[] = dummyNew;

  // coba fetch ke TMDB; bila gagal tetap pakai dummy
  try {
    if (process.env.TMDB_TOKEN) {
      trending = (await getTrendingMovies()) as unknown as Movie[];
      newReleases = await getNewReleases();
    }
  } catch {
    // diamkan -> fallback dummy
  }

  const hero = trending[0] ?? dummyTrending[0];

  return (
    // penting: offset konten supaya tidak ketutup header fixed 90px
    <div className="bg-[#0A0D12] text-white pt-0">
      {/* HERO */}
      <Hero movie={hero} />

      {/* TRENDING NOW */}
      <section className="mx-auto max-w-[1440px] px-[44px] pt-10 pb-14">
        <h2 className="text-2xl font-bold mb-6">Trending Now</h2>

        {/* grid 5 kolom, gap sama */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
          {trending.slice(0, 5).map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>

      {/* NEW RELEASE — grid 5 kolom, 3 baris -> 15 item */}
      <section className="mx-auto max-w-[1440px] px-[44px] pt-10 pb-20">
        <h2 className="text-2xl font-bold mb-6">New Release</h2>

        {/* 5 kolom × 3 baris (15 item), gap sama persis */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
          {newReleases.slice(0, 15).map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
