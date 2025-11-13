import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import {
  AuthProvider,
  useAuth,
} from './src/infrastructure/context/AuthContext';
import { MoviesProvider } from './src/infrastructure/context/MoviesContext';
import AuthStack from './src/presentation/navigation/AuthStack';
import AppTabs from './src/presentation/navigation/AppTabs';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import colors from './src/presentation/theme/colors';

function RootNavigator() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  return currentUser ? <AppTabs /> : <AuthStack />;
}

export default function App() {
  return (
    <AuthProvider>
      <MoviesProvider>
        <SafeAreaProvider
          style={{ flex: 1, backgroundColor: colors.background }}
        >
          <NavigationContainer theme={DarkTheme}>
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </MoviesProvider>
    </AuthProvider>
  );
}
