"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <>
      {/* overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden
      />

      {/* drawer */}
      <aside
        className={`fixed inset-y-0 left-0 w-72 bg-neutral-900 ring-1 ring-white/10 z-50
        transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="p-4 border-b border-white/10 font-semibold">Menu</div>
        <nav className="p-4 space-y-3 text-sm text-white/80">
          <Link href="/" onClick={onClose} className="block hover:text-white">
            Home
          </Link>
          <Link
            href="#trending"
            onClick={onClose}
            className="block hover:text-white"
            scroll
          >
            Trending
          </Link>
          <Link
            href="#new-release"
            onClick={onClose}
            className="block hover:text-white"
            scroll
          >
            New Release
          </Link>
        </nav>
      </aside>
    </>
  );
}
