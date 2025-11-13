import AsyncStorage from '@react-native-async-storage/async-storage';
import { WatchedMovie } from '../models/Movie';
import { STORAGE_KEYS } from './keys';

export async function getWatchedMovies(): Promise<WatchedMovie[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEYS.WATCHED_MOVIES);
  if (!data) return [];
  return JSON.parse(data);
}

export async function saveWatchedMovies(movies: WatchedMovie[]): Promise<void> {
  await AsyncStorage.setItem(
    STORAGE_KEYS.WATCHED_MOVIES,
    JSON.stringify(movies),
  );
}
