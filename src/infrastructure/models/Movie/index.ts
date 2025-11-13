export interface Movie {
  id: number;
  title: string;
  overview: string;
  posterPath?: string;
  releaseDate?: string;
  voteAverage?: number;
}

export interface WatchedMovie {
  movie: Movie;
  rating: number;
  watchedAt: string;
  userId: string;
}
