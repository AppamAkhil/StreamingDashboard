import { fetchMovies } from '../lib/tmdb';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';

export default async function HomePage() {
  const popular = await fetchMovies('popular');
  const nowPlaying = await fetchMovies('now_playing');
  const topRated = await fetchMovies('top_rated');

  return (
    <div>
      <HeroBanner movie={popular.results[0]} />
      <MovieRow movies={popular.results} categoryTitle="Popular" />
      <MovieRow movies={nowPlaying.results} categoryTitle="Now Playing" />
      <MovieRow movies={topRated.results} categoryTitle="Top Rated" />
    </div>
  );
}
