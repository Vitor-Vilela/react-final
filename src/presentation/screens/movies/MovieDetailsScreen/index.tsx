import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Movie } from '../../../../infrastructure/models/Movie';
import { getMovieDetails } from '../../../../data/tmdbApi';
import { useMovies } from '../../../../infrastructure/context/MoviesContext';
import colors from '../../../theme/colors';

type DetailsParams = { movieId: number; movie?: Movie };

type AnyRoute = RouteProp<Record<string, DetailsParams>, string>;

export default function MovieDetailsScreen() {
  const route = useRoute<AnyRoute>();
  const { movieId, movie: initialMovie } = route.params;

  const [movie, setMovie] = useState<Movie | null>(initialMovie ?? null);
  const [loading, setLoading] = useState(!initialMovie);

  const { rateMovie, myWatchedMovies } = useMovies();

  const [rating, setRating] = useState<number | null>(null);
  const [savedRating, setSavedRating] = useState<number | null>(null);

  useEffect(() => {
    if (movie) return;

    (async () => {
      setLoading(true);
      try {
        const data = await getMovieDetails(movieId);
        setMovie(data);
      } catch (error) {
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar os detalhes do filme.');
      } finally {
        setLoading(false);
      }
    })();
  }, [movie, movieId]);

  useEffect(() => {
    if (!movie) return;

    const found = myWatchedMovies.find(wm => wm.movie.id === movie.id);
    if (found) {
      setRating(found.rating);
      setSavedRating(found.rating);
    } else {
      setRating(null);
      setSavedRating(null);
    }
  }, [movie, myWatchedMovies]);

  async function handleSave() {
    if (!movie) return;
    if (rating == null) {
      Alert.alert('Avaliação', 'Escolha uma nota para o filme.');
      return;
    }

    await rateMovie(movie, rating);
    Alert.alert('Sucesso', 'Filme salvo na sua lista de assistidos.');
  }

  if (loading || !movie) {
    return (
      <View style={styles.center}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  const posterUri = movie.posterPath
    ? `https://image.tmdb.org/t/p/w342${movie.posterPath}`
    : undefined;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {posterUri ? (
        <Image
          source={{ uri: posterUri }}
          style={styles.poster}
          accessibilityLabel={`Pôster do filme ${movie.title}`}
        />
      ) : null}

      <Text style={styles.title} accessibilityRole="header">
        {movie.title}
      </Text>

      {movie.overview ? (
        <Text style={styles.overview}>{movie.overview}</Text>
      ) : null}

      <Text style={styles.sectionTitle}>Sua avaliação</Text>

      <View style={styles.ratingRow}>
        {[1, 2, 3, 4, 5].map(value => (
          <TouchableOpacity
            key={value}
            style={[
              styles.ratingButton,
              rating === value && styles.ratingButtonSelected,
            ]}
            onPress={() => setRating(value)}
            accessibilityRole="button"
            accessibilityLabel={`Dar nota ${value} para o filme`}
            accessibilityState={{ selected: rating === value }}
          >
            <Text
              style={[
                styles.ratingText,
                rating === value && styles.ratingTextSelected,
              ]}
            >
              {value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {savedRating != null && (
        <Text style={styles.savedRatingText}>
          Sua avaliação salva: {savedRating}/5
        </Text>
      )}

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        accessibilityRole="button"
        accessibilityLabel="Salvar filme na sua lista de assistidos"
        accessibilityHint="Adiciona o filme à tela Meus Filmes com a nota escolhida"
      >
        <Text style={styles.saveText}>Salvar na minha lista</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  container: {
    padding: 16,
    backgroundColor: colors.background,
  },
  poster: { width: '100%', height: 300, borderRadius: 8, marginBottom: 16 },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.textPrimary,
  },
  overview: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: colors.textPrimary,
  },
  ratingRow: { flexDirection: 'row', marginBottom: 8 },
  ratingButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: colors.surface,
  },
  ratingButtonSelected: {
    backgroundColor: colors.accentBlue,
    borderColor: colors.accentBlue,
  },
  ratingText: { color: colors.textPrimary, fontWeight: '600' },
  ratingTextSelected: { color: colors.textPrimary },
  savedRatingText: {
    marginBottom: 16,
    fontSize: 14,
    color: colors.accentGreen,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: colors.accentGreen,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    minHeight: 44,
    marginBottom: 40,
  },
  saveText: { color: colors.textPrimary, fontWeight: '600' },
});
