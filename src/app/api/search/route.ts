import { NextResponse } from "next/server";

const TMDB = "https://api.themoviedb.org/3";

type TMDBMovie = {
  id: number;
  title: string;
  release_date?: string;
  poster_path?: string | null;
};

type TMDBSearchResponse = { results: TMDBMovie[] };

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  if (!q.trim()) return NextResponse.json({ results: [] });

  const res = await fetch(
    `${TMDB}/search/movie?query=${encodeURIComponent(q)}&language=en-US`,
    {
      headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN || ""}` },
      next: { revalidate: 0 },
    }
  );

  if (!res.ok)
    return NextResponse.json({ results: [] }, { status: res.status });

  const data: TMDBSearchResponse = await res.json();

  const results = (data.results || []).slice(0, 8).map((m) => ({
    id: String(m.id),
    title: m.title,
    year: m.release_date?.slice(0, 4) ?? "",
    poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w185${m.poster_path}`
      : null,
  }));

  return NextResponse.json({ results });
}
