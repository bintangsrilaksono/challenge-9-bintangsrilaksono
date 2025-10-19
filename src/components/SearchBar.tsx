"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type SearchItem = {
  id: string;
  title: string;
  year: string;
  poster: string | null;
};

export default function SearchBar({
  variant = "default",
}: {
  variant?: "default" | "header";
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<SearchItem[]>([]);

  // debounce
  const debounced = useMemo(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    return (v: string) => {
      if (t) clearTimeout(t);
      t = setTimeout(async () => {
        if (!v.trim()) {
          setResults([]);
          return;
        }
        const r = await fetch(`/api/search?q=${encodeURIComponent(v)}`).then(
          (r) => r.json()
        );
        setResults((r?.results as SearchItem[]) || []);
        setOpen(true);
      }, 300);
    };
  }, []);

  useEffect(() => {
    debounced(q);
  }, [q, debounced]);

  // STYLE persis Figma untuk header
  const base =
    "rounded-2xl outline-none placeholder:text-white/50 text-white/90 focus:ring-1 focus:ring-white/20";
  const headerWrap =
    "relative w-[243px] h-[56px] bg-[#0A0D12]/60 ring-1 ring-[#252B37] flex items-center px-4 gap-3";
  const defaultWrap =
    "relative w-72 h-10 bg-white/10 ring-1 ring-white/15 flex items-center px-3 gap-2 rounded-lg";

  return (
    <div className="relative">
      <div className={variant === "header" ? headerWrap : defaultWrap}>
        {/* icon search */}
        <span className="text-white/60" aria-hidden>
          🔍
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => q && setOpen(true)}
          placeholder="Search Movie"
          className={`${base} bg-transparent w-full h-full`}
        />
      </div>

      {/* dropdown */}
      {open && results.length > 0 && (
        <div className="absolute mt-2 w-[min(360px,90vw)] z-50 rounded-xl bg-neutral-900 ring-1 ring-white/10 p-2">
          <ul className="max-h-80 overflow-auto">
            {results.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/movies/${r.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-2 py-2 hover:bg-white/5 rounded"
                >
                  {r.poster ? (
                    <img
                      src={r.poster}
                      alt=""
                      className="h-10 w-7 object-cover rounded"
                    />
                  ) : (
                    <div className="h-10 w-7 bg-white/10 rounded" />
                  )}
                  <span className="text-sm">{r.title}</span>
                  <span className="ml-auto text-xs text-white/50">
                    {r.year}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
