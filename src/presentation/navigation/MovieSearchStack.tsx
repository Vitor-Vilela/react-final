import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MovieSearchScreen from '../screens/movies/MovieSearchScreen';
import MovieDetailsScreen from '../screens/movies/MovieDetailsScreen';
import { Movie } from '../../infrastructure/models/Movie';

export type MovieStackParamList = {
  MovieSearch: undefined;
  MovieDetails: { movieId: number; movie?: Movie };
};

const Stack = createNativeStackNavigator<MovieStackParamList>();

export default function MovieSearchStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MovieSearch"
        component={MovieSearchScreen}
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
