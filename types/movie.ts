export interface Movie {
  id: number;
  title: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  overview?: string;
  release_date?: string;
  genre_ids?: number[];
}

export interface MovieDetail extends Movie {
  genres?: { id: number; name: string }[];
  tagline?: string;
  vote_average?: number;
  runtime?: number;
}
