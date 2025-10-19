// src/app/movies/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMovieDetail,
  getMovieCredits,
  getMovieVideos,
  Movie,
} from "@/lib/tmdb";

type Params = { params: { id: string } };

export async function generateMetadata({ params }: Params) {
  const id = Number(params.id);
  const movie = await getMovieDetail(id).catch(() => null);
  if (!movie) return {};
  return {
    title: `${movie.title} – Movie Explorer`,
    description: movie.overview || movie.title,
  };
}

export default async function MovieDetailPage({ params }: Params) {
  const id = Number(params.id);
  if (Number.isNaN(id)) return notFound();

  const movie = await getMovieDetail(id).catch(() => null);
  if (!movie) return notFound();

  const credits = await getMovieCredits(id).catch(() => ({
    cast: [],
    crew: [],
  }));
  const videos = await getMovieVideos(id).catch(() => ({ results: [] }));

  const bg = movie.backdropUrl || movie.posterUrl || "/next.svg";
  const trailerKey =
    videos?.results?.find((v) => v.site === "YouTube" && v.type === "Trailer")
      ?.key ?? null;

  return (
    <div className="text-white">
      {/* HEADER ala Figma */}
      <section className="relative h-[420px] md:h-[520px]">
        <Image
          src={bg ?? "/next.svg"}
          alt={movie.title}
          fill
          className="object-cover"
          // IMPORTANT: do NOT pass a loader function from server component
          unoptimized
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#0A0D12]" />

        <div className="relative mx-auto max-w-[1440px] px-[44px] pt-24 md:pt-28">
          <div className="flex gap-6">
            {/* Poster (opsional tampil besar di desktop) */}
            <div className="hidden md:block w-[180px] shrink-0 rounded-xl overflow-hidden ring-1 ring-white/10">
              <Image
                src={movie.posterUrl ?? "/next.svg"}
                alt={`${movie.title} poster`}
                width={360}
                height={540}
                className="h-auto w-full object-cover"
                unoptimized
              />
            </div>

            {/* Meta */}
            <div>
              <p className="text-xs text-white/70 mb-2">
                {movie.year} •{" "}
                {movie.genres?.map((g) => g.name).join(", ") || "Movie"}
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold">
                {movie.title}
              </h1>

              <div className="mt-3 flex items-center gap-3 text-sm">
                <span className="rounded-md bg-black/70 px-2 py-1 ring-1 ring-white/10">
                  ★ {movie.voteAverage?.toFixed(1) ?? "–"}
                </span>
                {movie.runtime ? <span>{movie.runtime} min</span> : null}
              </div>

              <p className="mt-4 max-w-2xl text-white/80 leading-7">
                {movie.overview}
              </p>

              <div className="mt-6 flex items-center gap-3">
                {trailerKey ? (
                  <a
                    href={`https://www.youtube.com/watch?v=${trailerKey}`}
                    target="_blank"
                    rel="noreferrer"
                    className="h-[44px] px-5 rounded-full bg-[#961200] hover:bg-[#b31717] transition
                               font-medium inline-flex items-center justify-center"
                  >
                    Watch Trailer
                  </a>
                ) : null}

                {/* Heart-only favorite button; interaction handled client-side */}
                <div className="inline-flex items-center">
                  <button
                    type="button"
                    aria-label="Toggle favorite"
                    className="h-[44px] w-[44px] rounded-full flex items-center justify-center
                               ring-1 ring-white/10 bg-white/5 hover:bg-white/10"
                    // placeholder: toggling client state would be inside a client component
                  >
                    {/* heart outline (fill toggled by client state in real impl) */}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 stroke-white/90 fill-none"
                    >
                      <path
                        d="M12 21s-7-4.35-10-7.36C-0.77 9.7 5.56 4 12 8c6.44-4 12.77 1.7 10 5.64C19 16.65 12 21 12 21z"
                        strokeWidth={1}
                        stroke="currentColor"
                        fill="none"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + CAST ala Figma */}
      <section className="mx-auto max-w-[1440px] px-[44px] py-10">
        {credits?.cast?.length ? (
          <>
            <h2 className="text-xl font-semibold mb-4">Cast &amp; Crew</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {credits.cast.slice(0, 12).map((c: any) => (
                <li
                  key={c.id}
                  className="rounded-xl bg-white/5 ring-1 ring-white/10 p-3 flex gap-3"
                >
                  <div className="w-12 h-12 rounded-md overflow-hidden bg-neutral-800 flex-shrink-0">
                    {c.profileUrl ? (
                      <Image
                        src={c.profileUrl}
                        alt={c.name}
                        width={48}
                        height={48}
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full bg-neutral-900" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium line-clamp-1">
                      {c.name}
                    </div>
                    <div className="text-xs text-white/70 line-clamp-1">
                      {c.character}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white underline-offset-4 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
