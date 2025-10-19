// src/lib/tmdb.ts
const TMDB = "https://api.themoviedb.org/3";

/** --- RAW shapes dari TMDB (sederhanakan sesuai kebutuhan) --- */
type TmdbMovieRaw = {
  id: string;
  title?: string;
  name?: string;
  overview?: string;
  backdrop_path: string | null;
  poster_path: string | null;
  release_date?: string;
  genres?: { id: number; name: string }[];
  runtime?: number;
  vote_average?: number;
};

type TmdbCreditRaw = {
  id: number;
  name?: string;
  character?: string;
  profile_path?: string | null;
};

type TmdbCreditsResponse = {
  cast?: TmdbCreditRaw[];
  crew?: any[];
};

type TmdbVideoRaw = {
  id?: string;
  site?: string;
  type?: string;
  key?: string;
};
type TmdbVideosResponse = {
  results?: TmdbVideoRaw[];
};

/** ukuran image yang kita pakai; tambahkan w185 untuk profile */
type ImgSize = "w185" | "w500" | "w780" | "original";
const img = (path: string | null, size: ImgSize = "w780") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

const headers = {
  Authorization: `Bearer ${process.env.TMDB_TOKEN ?? ""}`,
};

/** Tipe Movie yang kita pakai di UI */
export type Movie = {
  id: number;
  title: string;
  overview: string;
  backdropUrl: string | null;
  posterUrl: string | null;
  year?: string;
  genres?: { id: number; name: string }[];
  runtime?: number;
  voteAverage?: number;
};

/** helper map raw -> Movie */
function mapMovie(m: TmdbMovieRaw): Movie {
  return {
    id: m.id,
    title: m.title ?? m.name ?? "",
    overview: m.overview ?? "",
    backdropUrl: img(m.backdrop_path, "original"),
    posterUrl: img(m.poster_path, "w500"),
    year: m.release_date ? m.release_date.split("-")[0] : undefined,
    genres: m.genres,
    runtime: m.runtime,
    voteAverage: m.vote_average,
  };
}

/** ===== LIST MOVIES ===== */

/** Trending (dipakai untuk "Trending Now") */
export async function getTrendingMovies() {
  const res = await fetch(`${TMDB}/trending/movie/day?language=en-US`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("tmdb trending error");
  const data = (await res.json()) as { results?: TmdbMovieRaw[] };
  return (data.results ?? []).map(mapMovie);
}

/** New Release (pakai now_playing) */
export async function getNewReleases() {
  const res = await fetch(`${TMDB}/movie/now_playing?language=en-US&page=1`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("tmdb new releases error");
  const data = (await res.json()) as { results?: TmdbMovieRaw[] };
  return (data.results ?? []).map(mapMovie);
}

/** Alias supaya import lama tidak error */
export const getPopularMovies = getNewReleases;

/** ===== DETAIL / CREDITS / VIDEOS ===== */

/** Detail film */
export async function getMovieDetail(id: number) {
  const res = await fetch(`${TMDB}/movie/${id}?language=en-US`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("tmdb detail error");
  const m = (await res.json()) as TmdbMovieRaw;
  return mapMovie(m);
}

/** Credits (cast & crew) — kita map cast supaya ada `profileUrl` */
export async function getMovieCredits(id: number) {
  const res = await fetch(`${TMDB}/movie/${id}/credits?language=en-US`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("tmdb credits error");
  const j = (await res.json()) as TmdbCreditsResponse;

  const cast =
    (j.cast ?? []).map((c) => ({
      id: c.id,
      name: c.name ?? "",
      character: c.character ?? "",
      profileUrl: img(c.profile_path ?? null, "w185"),
    })) ?? [];

  const crew = j.crew ?? [];

  return { cast, crew };
}

/** Videos (trailer, teaser...) */
export async function getMovieVideos(id: number) {
  const res = await fetch(`${TMDB}/movie/${id}/videos?language=en-US`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("tmdb videos error");
  const v = (await res.json()) as TmdbVideosResponse;
  return v;
}
