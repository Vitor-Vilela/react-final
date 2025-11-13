import React, { createContext, useContext, useEffect, useState } from 'react';
import { WatchedMovie, Movie } from '../models/Movie';
import {
  getWatchedMovies,
  saveWatchedMovies,
} from '../storage/watchedMoviesStorage';
import { useAuth } from './AuthContext';

interface MoviesContextData {
  watchedMovies: WatchedMovie[];
  myWatchedMovies: WatchedMovie[];
  loading: boolean;
  rateMovie: (movie: Movie, rating: number) => Promise<void>;
}

const MoviesContext = createContext<MoviesContextData>({} as MoviesContextData);

export const MoviesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [watchedMovies, setWatchedMovies] = useState<WatchedMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    async function load() {
      const stored = await getWatchedMovies();
      setWatchedMovies(stored);
      setLoading(false);
    }
    load();
  }, []);

  const myWatchedMovies = currentUser
    ? watchedMovies.filter(wm => wm.userId === currentUser.id)
    : [];

  async function rateMovie(movie: Movie, rating: number) {
    if (!currentUser) return;

    const existingIndex = watchedMovies.findIndex(
      wm => wm.userId === currentUser.id && wm.movie.id === movie.id,
    );

    let newMovies: WatchedMovie[];

    if (existingIndex >= 0) {
      newMovies = [...watchedMovies];
      newMovies[existingIndex] = {
        ...newMovies[existingIndex],
        rating,
        watchedAt: new Date().toISOString(),
      };
    } else {
      const newItem: WatchedMovie = {
        userId: currentUser.id,
        movie,
        rating,
        watchedAt: new Date().toISOString(),
      };
      newMovies = [...watchedMovies, newItem];
    }

    setWatchedMovies(newMovies);
    await saveWatchedMovies(newMovies);
  }

  return (
    <MoviesContext.Provider
      value={{ watchedMovies, myWatchedMovies, loading, rateMovie }}
    >
      {children}
    </MoviesContext.Provider>
  );
};

export function useMovies() {
  return useContext(MoviesContext);
}
