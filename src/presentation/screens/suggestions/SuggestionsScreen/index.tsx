import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { searchMovies } from '../../../../data/tmdbApi';
import { Movie } from '../../../../infrastructure/models/Movie';
import colors from '../../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { getSuggestion } from '../../../../data/geminiApi';

export default function SuggestionsScreen() {
  const [description, setDescription] = useState('');
  const [suggestion, setSuggestion] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<any>();

  async function handleSuggest() {
    const text = description.trim();
    if (!text) {
      Alert.alert('Campo vazio', 'Descreva o tipo de filme que deseja.');
      return;
    }

    setLoading(true);
    setSuggestion(null);
    try {
      const llm = await getSuggestion(text);

      const results = await searchMovies(llm.tmdb_query);
      if (results.length === 0) {
        Alert.alert('Nenhum resultado encontrado na TMDb.');
        return;
      }

      const movie = results[0];
      setSuggestion(movie);
    } catch (e: any) {
      console.error(e);
      Alert.alert('Erro', e?.message || 'Falha ao gerar sugestão.');
    } finally {
      setLoading(false);
    }
  }

  function handleOpenDetails() {
    if (!suggestion) return;
    navigation.navigate('MovieDetails', {
      movieId: suggestion.id,
      movie: suggestion,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header} accessibilityRole="header">
        Sugestão Inteligente 🎬
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Descreva seu interesse aqui..."
        placeholderTextColor={colors.placeholder}
        value={description}
        onChangeText={setDescription}
        accessibilityLabel="Descrição do tipo de filme desejado"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSuggest}
        accessibilityRole="button"
        accessibilityLabel="Gerar sugestão com IA"
      >
        <Text style={styles.buttonText}>
          {loading ? 'Gerando...' : 'Pedir sugestão'}
        </Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color={colors.accentBlue} />}

      {suggestion && (
        <TouchableOpacity
          style={styles.card}
          onPress={handleOpenDetails}
          accessible
          accessibilityRole="button"
          accessibilityLabel={`Abrir detalhes do filme ${suggestion.title}`}
        >
          {suggestion.posterPath ? (
            <Image
              source={{
                uri: `https://image.tmdb.org/t/p/w342${suggestion.posterPath}`,
              }}
              style={styles.poster}
              accessibilityLabel={`Pôster de ${suggestion.title}`}
            />
          ) : (
            <View
              style={styles.posterPlaceholder}
              accessibilityLabel={`Sem pôster para ${suggestion.title}`}
            />
          )}
          <View style={styles.textBox}>
            <Text style={styles.title}>{suggestion.title}</Text>
            <Text style={styles.subtitle}>{suggestion.overview}</Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  button: {
    backgroundColor: colors.accentBlue,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: { color: colors.textPrimary, fontWeight: '600' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  poster: { width: 90, height: 135, borderRadius: 8, marginRight: 12 },
  posterPlaceholder: {
    width: 90,
    height: 135,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: colors.borderSoft,
  },
  textBox: { flex: 1 },
  title: {
    color: colors.textPrimary,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 6,
  },
  subtitle: { color: colors.textSecondary, fontSize: 13 },
});
