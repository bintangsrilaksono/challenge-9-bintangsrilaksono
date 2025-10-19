import { NextResponse } from "next/server";

const TMDB = "https://api.themoviedb.org/3";

type Video = {
  key: string;
  site: string;
  type: string;
};

export async function GET(req: Request) {
  const searchParams = new URL(req.url).searchParams;
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });

  const res = await fetch(`${TMDB}/movie/${id}/videos?language=en-US`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN || ""}` },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    return NextResponse.json({ error: "tmdb error" }, { status: res.status });
  }

  const data = (await res.json()) as { results: Video[] };

  const vid =
    data.results.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
    data.results.find((v) => v.site === "YouTube");

  if (!vid) return NextResponse.json({ key: null });
  return NextResponse.json({ key: vid.key });
}
