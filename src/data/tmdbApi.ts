import { Movie } from '../infrastructure/models/Movie';

const TMDB_API_KEY = '';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const LANGUAGE = 'pt-BR';

function mapTmdbMovieToMovie(item: any): Movie {
  return {
    id: item.id,
    title: item.title,
    overview: item.overview,
    posterPath: item.poster_path,
    releaseDate: item.release_date,
    voteAverage: item.vote_average,
  };
}

export async function searchMovies(query: string): Promise<Movie[]> {
  const url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=${LANGUAGE}&query=${encodeURIComponent(
    query,
  )}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Erro ao buscar filmes');
  }

  const data = await response.json();

  return data.results.map(mapTmdbMovieToMovie);
}

export async function getMovieDetails(movieId: number): Promise<Movie> {
  const url = `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=${LANGUAGE}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Erro ao carregar detalhes do filme');
  }

  const item = await response.json();

  return mapTmdbMovieToMovie(item);
}

export async function getPopularMovies(): Promise<Movie[]> {
  const url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=${LANGUAGE}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Erro ao carregar filmes populares');
  }

  const data = await response.json();

  return data.results.map(mapTmdbMovieToMovie);
}
