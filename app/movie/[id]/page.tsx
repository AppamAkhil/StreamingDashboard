import { fetchMovieById } from '../../../lib/tmdb';
import Image from 'next/image';

export default async function MoviePage({ params }: { params: { id: string } }) {
  const data = await fetchMovieById(params.id);
  console.log('Detail params.id:', params.id);

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8">
      <Image
        src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
        alt={data.title}
        width={300}
        height={450}
        className="rounded shadow-lg"
      />
      <div>
        <h1 className="text-3xl font-bold">{data.title}</h1>
        <p className="text-gray-300 italic">{data.tagline}</p>
        <p className="mt-2">{data.overview}</p>
        <p className="mt-2 font-semibold">Release Date: {data.release_date}</p>
        <p>
          Genres:{' '}
          {data.genres?.map((g: { id: number; name: string }) => g.name).join(', ')}
        </p>
      </div>
    </div>
  );
}
