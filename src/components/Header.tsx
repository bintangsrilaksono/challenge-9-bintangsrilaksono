// src/components/Header.tsx
"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-[60]
                 bg-[#0A0D12]/70 backdrop-blur border-b border-white/10"
      style={{ height: 90 }}
    >
      {/* Frame: width fixed 1440, padding L/R ±44px */}
      <div className="mx-auto max-w-[1440px] h-full px-[44px] flex items-center justify-between">
        {/* KIRI: Brand + Menu (Hug width, tinggi 46) */}
        <div className="flex items-center gap-8 h-[46px]">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2">
            <span
              className="inline-block h-4 w-5 rounded-[3px] bg-white/90"
              aria-hidden
            />
            <span className="text-white font-semibold text-[20px] leading-none">
              Movie
            </span>
          </Link>

          {/* Menu */}
          <nav className="flex items-center gap-8 text-sm text-white/85">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/" className="hover:text-white transition-colors">
              Favorites
            </Link>
          </nav>
        </div>

        {/* KANAN: Search pill 243 × 56 */}
        <div className="hidden md:block">
          <SearchBar variant="header" />
        </div>
      </div>
    </header>
  );
}
