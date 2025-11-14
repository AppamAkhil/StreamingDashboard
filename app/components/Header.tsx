'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-black text-white p-4 flex justify-between items-center shadow">
      <Link href="/" className="text-2xl font-bold">Streaming Dashboard</Link>
      <nav>
        {/* Navigation can be added here */}
      </nav>
    </header>
  );
}
