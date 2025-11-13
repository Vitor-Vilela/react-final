import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SuggestionsScreen from '../screens/suggestions/SuggestionsScreen';
import MovieDetailsScreen from '../screens/movies/MovieDetailsScreen';
import { Movie } from '../../infrastructure/models/Movie';

export type SuggestionsStackParamList = {
  SuggestionsHome: undefined;
  MovieDetails: { movieId: number; movie?: Movie };
};

const Stack = createNativeStackNavigator<SuggestionsStackParamList>();

export default function SuggestionsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SuggestionsHome"
        component={SuggestionsScreen}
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
