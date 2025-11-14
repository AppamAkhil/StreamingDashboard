'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/70 to-transparent backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/">
          <a className="text-white font-bold text-xl">StreamDash</a>
        </Link>

        <nav className="hidden sm:flex gap-4 items-center">
          <Link href="/"><a className="text-sm">Home</a></Link>
          <a className="text-sm">Browse</a>
          <a className="text-sm">My List</a>
        </nav>

        <div className="sm:hidden">
          <button onClick={() => setOpen(v => !v)} aria-label="menu">
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="sm:hidden bg-black/80 px-4 pb-4">
          <Link href="/"><a className="block py-2">Home</a></Link>
          <a className="block py-2">Browse</a>
          <a className="block py-2">My List</a>
        </div>
      )}
    </header>
  );
}
