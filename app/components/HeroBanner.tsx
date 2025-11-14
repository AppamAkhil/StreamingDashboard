import Image from 'next/image';
import { Movie } from '../../types/movie';

export default function HeroBanner({ movie }: { movie: Movie }) {
  return (
    <section className="relative h-72 md:h-96">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute bottom-4 left-4 text-white font-bold text-xl bg-black/60 p-2 rounded">
        <h1>{movie.title}</h1>
      </div>
    </section>
  );
}
