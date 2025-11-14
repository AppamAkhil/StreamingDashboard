const BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function fetchMovies(category: string) {
  const url = `${BASE}/movie/${category}?api_key=${API_KEY}`;
  console.log('URL:', url);
  console.log('TMDB_API_KEY:', API_KEY);

  const res = await fetch(url);

  if (!res.ok) {
    const errorText = await res.text();
    console.error('Error response:', res.status, errorText);
    throw new Error('Failed to fetch movies');
  }

  return res.json();
}

export async function fetchMovieById(id: string) {
  const url = `${BASE}/movie/${id}?api_key=${API_KEY}`;
  console.log('Fetching movie:', url);

  const res = await fetch(url);

  if (!res.ok) {
    const errorText = await res.text();
    console.error('Error response:', res.status, errorText);
    throw new Error('Failed to fetch movie');
  }
  return res.json();
}
