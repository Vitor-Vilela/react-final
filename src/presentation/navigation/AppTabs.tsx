/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, View, Text, StyleSheet } from 'react-native';
import MovieSearchStack from './MovieSearchStack';
import MyMoviesStack from './MyMoviesStack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import colors from '../theme/colors';
import { useAuth } from '../../infrastructure/context/AuthContext';
import SuggestionsStack from './SuggestionStack';

export type AppTabsParamList = {
  Movies: undefined;
  MyMovies: undefined;
  Profile: undefined;
  Suggestions: undefined;
};

const Tab = createBottomTabNavigator<AppTabsParamList>();

const searchWhite = require('../assets/icons/search-white.png');
const searchBlue = require('../assets/icons/search-blue.png');
const lampWhite = require('../assets/icons/lamp-white.png');
const lampBlue = require('../assets/icons/lamp-blue.png');
const listWhite = require('../assets/icons/list-white.png');
const listBlue = require('../assets/icons/list-blue.png');

export default function AppTabs() {
  const { currentUser } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 64,
        },
        tabBarInactiveTintColor: '#fff',
        tabBarActiveTintColor: colors.accentBlue,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="Movies"
        component={MovieSearchStack}
        options={{
          title: 'Buscar',
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={focused ? searchBlue : searchWhite}
              style={[styles.icon, { width: size, height: size }]}
              resizeMode="contain"
              accessible
              accessibilityLabel="Aba Buscar"
              accessibilityHint="Exibe a tela de busca de filmes"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Suggestions"
        component={SuggestionsStack}
        options={{
          title: 'Sugestões',
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={focused ? lampBlue : lampWhite}
              style={[styles.icon, { width: size, height: size }]}
              resizeMode="contain"
              accessible
              accessibilityLabel="Aba Sugestões"
              accessibilityHint="Exibe a tela de sugestão de filmes"
            />
          ),
        }}
      />

      <Tab.Screen
        name="MyMovies"
        component={MyMoviesStack}
        options={{
          title: 'Meus filmes',
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={focused ? listBlue : listWhite}
              style={[styles.icon, { width: size, height: size }]}
              resizeMode="contain"
              accessible
              accessibilityLabel="Aba Meus filmes"
              accessibilityHint="Exibe sua lista de filmes avaliados"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused, size }) => {
            if (currentUser?.avatarUri) {
              return (
                <Image
                  source={{ uri: currentUser.avatarUri }}
                  style={[
                    styles.avatar,
                    {
                      width: size,
                      height: size,
                      borderRadius: size / 2,
                    },
                    focused ? styles.avatarFocused : styles.avatarUnfocused,
                  ]}
                  accessible
                  accessibilityLabel="Aba Perfil"
                  accessibilityHint="Exibe a tela de perfil do usuário"
                />
              );
            }

            const initial = (currentUser?.name?.charAt(0)?.toUpperCase() ??
              'P') as string;

            return (
              <View
                style={[
                  styles.avatarFallback,
                  {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                  },
                  focused ? styles.avatarFocused : styles.avatarUnfocused,
                ]}
                accessible
                accessibilityLabel="Aba Perfil"
                accessibilityHint="Exibe a tela de perfil do usuário"
              >
                <Text
                  style={[
                    styles.avatarText,
                    focused
                      ? styles.avatarTextActive
                      : styles.avatarTextInactive,
                  ]}
                >
                  {initial}
                </Text>
              </View>
            );
          },
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: {},

  avatar: {
    borderWidth: 2,
  },
  avatarFocused: {
    borderColor: colors.accentBlue,
  },
  avatarUnfocused: {
    borderColor: 'transparent',
  },

  avatarFallback: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
  },
  avatarTextActive: {
    color: colors.accentBlue,
  },
  avatarTextInactive: {
    color: '#fff',
  },
});
