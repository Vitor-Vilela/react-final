import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyMoviesScreen from '../screens/movies/MyMoviesScreen';
import MovieDetailsScreen from '../screens/movies/MovieDetailsScreen';
import { Movie } from '../../infrastructure/models/Movie';

export type MyMoviesStackParamList = {
  MyMoviesList: undefined;
  MovieDetails: { movieId: number; movie?: Movie };
};

const Stack = createNativeStackNavigator<MyMoviesStackParamList>();

export default function MyMoviesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MyMoviesList"
        component={MyMoviesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MovieDetails"
        component={MovieDetailsScreen}
        options={{ title: 'Detalhes' }}
      />
    </Stack.Navigator>
  );
}
