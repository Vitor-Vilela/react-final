import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../navigation/AuthStack';
import { useAuth } from '../../../../infrastructure/context/AuthContext';
import {
  launchCamera,
  launchImageLibrary,
  ImageLibraryOptions,
  CameraOptions,
} from 'react-native-image-picker';
import colors from '../../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  function validateFields() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Cadastro', 'Preencha nome, e-mail e senha.');
      return false;
    }
    return true;
  }

  async function handleRegister() {
    if (!validateFields()) return;

    try {
      setLoading(true);
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        avatarUri,
      });
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível concluir o cadastro.');
    } finally {
      setLoading(false);
    }
  }

  function handleImageResult(result: any) {
    if (result.didCancel) {
      return;
    }

    const asset = result.assets?.[0];

    if (asset?.uri) {
      setAvatarUri(asset.uri);
    } else {
      Alert.alert('Imagem', 'Não foi possível obter a imagem selecionada.');
    }
  }

  async function handlePickFromGallery() {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      selectionLimit: 1,
    };

    try {
      const result = await launchImageLibrary(options);
      handleImageResult(result);
    } catch (error) {
      console.error(error);
      Alert.alert('Imagem', 'Erro ao abrir a galeria.');
    }
  }

  async function handleTakePhoto() {
    const options: CameraOptions = {
      mediaType: 'photo',
      saveToPhotos: true,
    };

    try {
      const result = await launchCamera(options);
      handleImageResult(result);
    } catch (error) {
      console.error(error);
      Alert.alert('Imagem', 'Erro ao abrir a câmera.');
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        <Text style={styles.title} accessibilityRole="header">
          Criar conta
        </Text>

        <View style={styles.avatarContainer}>
          {avatarUri ? (
            <Image
              source={{ uri: avatarUri }}
              style={styles.avatar}
              accessibilityLabel={
                name
                  ? `Foto de perfil selecionada para ${name}`
                  : 'Foto de perfil selecionada'
              }
            />
          ) : (
            <View
              style={styles.avatarPlaceholder}
              accessible
              accessibilityLabel="Foto de perfil não selecionada. Um círculo cinza representa a foto de perfil padrão."
            >
              <Text style={styles.avatarPlaceholderText}>?</Text>
            </View>
          )}

          <View style={styles.avatarButtonsRow}>
            <TouchableOpacity
              style={styles.smallButton}
              onPress={handlePickFromGallery}
              accessibilityRole="button"
              accessibilityLabel="Escolher foto da galeria"
              accessibilityHint="Abre a galeria do dispositivo para escolher uma foto de perfil"
            >
              <Text style={styles.smallButtonText}>Galeria</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.smallButton}
              onPress={handleTakePhoto}
              accessibilityRole="button"
              accessibilityLabel="Tirar foto com a câmera"
              accessibilityHint="Abre a câmera do dispositivo para tirar uma foto de perfil"
            >
              <Text style={styles.smallButtonText}>Câmera</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={name}
          onChangeText={setName}
          accessibilityLabel="Campo de nome completo"
          returnKeyType="next"
          placeholderTextColor={colors.textSecondary}
        />

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          accessibilityLabel="Campo de e-mail"
          returnKeyType="next"
          placeholderTextColor={colors.textSecondary}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          accessibilityLabel="Campo de senha"
          returnKeyType="done"
          placeholderTextColor={colors.textSecondary}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          accessibilityRole="button"
          accessibilityLabel="Concluir cadastro"
          accessibilityHint="Cria uma nova conta com os dados informados e faz login automaticamente"
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Voltar para a tela de login"
          accessibilityHint="Retorna para a tela anterior sem criar conta"
        >
          <Text style={styles.linkText}>Já tenho conta</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 32,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  avatarButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  smallButton: {
    backgroundColor: colors.accentBlue,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  smallButtonText: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
  },
  button: {
    backgroundColor: colors.accentGreen,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
    minHeight: 44,
  },
  buttonText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  linkButton: {
    paddingVertical: 8,
    alignItems: 'center',
    minHeight: 44,
  },
  linkText: {
    color: colors.accentBlueLight,
  },
});
