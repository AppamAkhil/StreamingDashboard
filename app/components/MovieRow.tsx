'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Movie } from '../../types/movie';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <section>
      <h3 className="text-lg font-semibold p-2">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto py-4 scroll-snap-x">
        {movies.map((m) => (
          <Link key={m.id} href={`/movie/${m.id}`}>
            <div className="min-w-[150px] block">
              <Image src={`https://image.tmdb.org/t/p/w342${m.poster_path}`} alt={m.title} width={200} height={300} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
