import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../models/User';
import { STORAGE_KEYS } from './keys';

export async function getUsers(): Promise<User[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
  if (!data) return [];
  return JSON.parse(data);
}

export async function saveUsers(users: User[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export async function getCurrentUserId(): Promise<string | null> {
  const userId = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
  return userId;
}

export async function setCurrentUserId(userId: string): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, userId);
}

export async function removeCurrentUserId(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
}
