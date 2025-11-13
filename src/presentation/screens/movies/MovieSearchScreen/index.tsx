import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MovieStackParamList } from '../../../navigation/MovieSearchStack';
import { searchMovies, getPopularMovies } from '../../../../data/tmdbApi';
import { Movie } from '../../../../infrastructure/models/Movie';
import { useMovies } from '../../../../infrastructure/context/MoviesContext';
import colors from '../../../theme/colors';

type Props = NativeStackScreenProps<MovieStackParamList, 'MovieSearch'>;

export default function MovieSearchScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDefaultList, setIsDefaultList] = useState(true);
  const { myWatchedMovies } = useMovies();

  useEffect(() => {
    loadDefaultMovies();
  }, []);

  async function loadDefaultMovies() {
    setLoading(true);
    try {
      const data = await getPopularMovies();
      setMovies(data);
      setIsDefaultList(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    const trimmed = query.trim();

    if (!trimmed) {
      await loadDefaultMovies();
      return;
    }

    setLoading(true);
    try {
      const data = await searchMovies(trimmed);
      setMovies(data);
      setIsDefaultList(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  function renderItem({ item }: { item: Movie }) {
    const posterUri = item.posterPath
      ? `https://image.tmdb.org/t/p/w185${item.posterPath}`
      : undefined;

    const watched = myWatchedMovies.find(wm => wm.movie.id === item.id);

    const baseLabel = `Ver detalhes do filme ${item.title}`;
    const accessibilityLabel = watched
      ? `${baseLabel}. Você já avaliou este filme com nota ${watched.rating}.`
      : baseLabel;

    return (
      <TouchableOpacity
        style={[styles.card, watched && styles.cardRated]}
        onPress={() =>
          navigation.navigate('MovieDetails', { movieId: item.id, movie: item })
        }
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint="Abre a tela de detalhes do filme selecionado"
      >
        {posterUri ? (
          <Image
            source={{ uri: posterUri }}
            style={styles.poster}
            accessibilityLabel={`Pôster do filme ${item.title}`}
          />
        ) : (
          <View
            style={styles.posterPlaceholder}
            accessible
            accessibilityLabel={`Pôster indisponível do filme ${item.title}`}
          />
        )}
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          {item.releaseDate ? (
            <Text style={styles.cardSubtitle}>
              Lançamento: {item.releaseDate}
            </Text>
          ) : null}
          {typeof item.voteAverage === 'number' ? (
            <Text style={styles.cardSubtitle}>
              Nota TMDB: {item.voteAverage.toFixed(1)}
            </Text>
          ) : null}
          {watched ? (
            <Text style={styles.alreadyRated}>
              Sua nota: {watched.rating}/5
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar filmes..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSearch}
        accessibilityLabel="Campo de busca de filmes"
        placeholderTextColor={colors.textSecondary}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSearch}
        accessibilityRole="button"
        accessibilityLabel="Buscar filmes"
        accessibilityHint="Busca filmes pelo texto digitado no campo de busca. Se o campo estiver vazio, mostra filmes populares."
      >
        <Text style={styles.buttonText}>
          {loading ? 'Carregando...' : 'Buscar'}
        </Text>
      </TouchableOpacity>

      {isDefaultList && !query.trim() ? (
        <Text style={styles.subtitle} accessibilityRole="text">
          Sugestões de filmes populares
        </Text>
      ) : null}

      <FlatList
        data={movies}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          !loading ? (
            <Text style={styles.emptyText}>
              Nenhum filme encontrado para sua busca.
            </Text>
          ) : null
        }
        accessibilityLabel={
          isDefaultList
            ? 'Lista de filmes populares'
            : 'Lista de resultados de filmes buscados'
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
  },
  button: {
    backgroundColor: colors.accentBlue,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 8,
    minHeight: 44,
  },
  buttonText: { color: colors.textPrimary, fontWeight: '600' },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  listContent: { paddingBottom: 16 },
  card: {
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: 8,
    marginBottom: 8,
    minHeight: 44,
    backgroundColor: colors.surfaceAlt,
  },
  cardRated: {
    borderColor: colors.accentGreen,
    backgroundColor: '#163022',
  },
  poster: { width: 60, height: 90, borderRadius: 4, marginRight: 8 },
  posterPlaceholder: {
    width: 60,
    height: 90,
    borderRadius: 4,
    marginRight: 8,
    backgroundColor: colors.border,
  },
  cardText: { flex: 1, justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  cardSubtitle: { fontSize: 12, color: colors.textSecondary },
  alreadyRated: {
    marginTop: 4,
    fontSize: 12,
    color: colors.accentGreen,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 16,
    textAlign: 'center',
  },
});
