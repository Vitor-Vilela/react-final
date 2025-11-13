import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useMovies } from '../../../../infrastructure/context/MoviesContext';
import { useAuth } from '../../../../infrastructure/context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MyMoviesStackParamList } from '../../../navigation/MyMoviesStack';
import colors from '../../../theme/colors';

export default function MyMoviesScreen() {
  const { myWatchedMovies } = useMovies();
  const { currentUser } = useAuth();

  const navigation =
    useNavigation<NativeStackNavigationProp<MyMoviesStackParamList>>();

  if (!currentUser) return null;

  function handleOpenDetails(item: (typeof myWatchedMovies)[number]) {
    navigation.navigate('MovieDetails', {
      movieId: item.movie.id,
      movie: item.movie,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header} accessibilityRole="header">
        Meus filmes assistidos
      </Text>

      <FlatList
        data={myWatchedMovies}
        keyExtractor={item => `${item.userId}-${item.movie.id}`}
        ListEmptyComponent={
          <Text style={styles.empty}>Você ainda não avaliou nenhum filme.</Text>
        }
        renderItem={({ item }) => {
          const posterUri = item.movie.posterPath
            ? `https://image.tmdb.org/t/p/w185${item.movie.posterPath}`
            : undefined;

          return (
            <TouchableOpacity
              style={styles.item}
              onPress={() => handleOpenDetails(item)}
              accessible
              accessibilityRole="button"
              accessibilityLabel={`Filme ${item.movie.title} com nota ${item.rating}`}
              accessibilityHint="Abre a tela de detalhes do filme que você já assistiu e avaliou"
            >
              {posterUri ? (
                <Image
                  source={{ uri: posterUri }}
                  style={styles.poster}
                  accessibilityLabel={`Pôster do filme ${item.movie.title}`}
                />
              ) : (
                <View
                  style={styles.posterPlaceholder}
                  accessible
                  accessibilityLabel={`Pôster indisponível do filme ${item.movie.title}`}
                />
              )}
              <View style={styles.itemText}>
                <Text style={styles.title}>{item.movie.title}</Text>
                <Text style={styles.subtitle}>Sua nota: {item.rating}/5</Text>
                {item.movie.releaseDate ? (
                  <Text style={styles.subtitle}>
                    Lançamento: {item.movie.releaseDate}
                  </Text>
                ) : null}
              </View>
            </TouchableOpacity>
          );
        }}
        accessibilityLabel="Lista de filmes assistidos e avaliados pelo usuário"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.textPrimary,
  },
  empty: { fontSize: 14, color: colors.textSecondary },
  item: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
    minHeight: 44,
    backgroundColor: colors.surfaceAlt,
  },
  poster: { width: 60, height: 90, borderRadius: 4, marginRight: 8 },
  posterPlaceholder: {
    width: 60,
    height: 90,
    borderRadius: 4,
    marginRight: 8,
    backgroundColor: colors.border,
  },
  itemText: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  subtitle: { fontSize: 12, color: colors.textSecondary },
});
