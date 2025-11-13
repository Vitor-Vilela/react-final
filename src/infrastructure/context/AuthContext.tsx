import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { User } from '../models/User';
import {
  getUsers,
  saveUsers,
  getCurrentUserId,
  setCurrentUserId,
  removeCurrentUserId,
} from '../storage/userStorage';

interface AuthContextData {
  currentUser: User | null;
  users: User[];
  loading: boolean;
  register: (data: {
    name: string;
    email: string;
    password: string;
    avatarUri?: string;
  }) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const storedUsers = await getUsers();
        setUsers(storedUsers);

        const storedCurrentUserId = await getCurrentUserId();
        if (storedCurrentUserId) {
          const foundUser = storedUsers.find(u => u.id === storedCurrentUserId);
          if (foundUser) {
            setCurrentUser(foundUser);
          }
        }
      } catch (error) {
        console.error('Erro AuthContext:', error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  async function register({
    name,
    email,
    password,
    avatarUri,
  }: {
    name: string;
    email: string;
    password: string;
    avatarUri?: string;
  }) {
    const emailLower = email.toLowerCase();

    const exists = users.some(u => u.email.toLowerCase() === emailLower);
    if (exists) {
      Alert.alert('Cadastro', 'Já existe um usuário com este e-mail.');
      return;
    }

    const newUser: User = {
      id: emailLower,
      name,
      email: emailLower,
      password,
      avatarUri,
    };

    const newUsers = [...users, newUser];
    setUsers(newUsers);
    await saveUsers(newUsers);

    setCurrentUser(newUser);
    await setCurrentUserId(newUser.id);
  }

  async function login(email: string, password: string) {
    const emailLower = email.toLowerCase();

    const found = users.find(
      u => u.email.toLowerCase() === emailLower && u.password === password,
    );

    if (!found) {
      Alert.alert('Login', 'E-mail ou senha inválidos.');
      return;
    }

    setCurrentUser(found);
    await setCurrentUserId(found.id);
  }

  async function logout() {
    setCurrentUser(null);
    await removeCurrentUserId();
  }

  return (
    <AuthContext.Provider
      value={{ currentUser, users, loading, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}
