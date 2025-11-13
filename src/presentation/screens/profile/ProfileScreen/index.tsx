import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useAuth } from '../../../../infrastructure/context/AuthContext';
import colors from '../../../theme/colors';

export default function ProfileScreen() {
  const { currentUser, logout } = useAuth();

  if (!currentUser) return null;

  return (
    <View style={styles.container}>
      {currentUser.avatarUri ? (
        <Image
          source={{ uri: currentUser.avatarUri }}
          style={styles.avatar}
          accessibilityLabel={`Foto de perfil de ${currentUser.name}`}
        />
      ) : (
        <View
          style={styles.placeholderAvatar}
          accessible
          accessibilityLabel={`Foto de perfil padrão de ${currentUser.name}`}
        >
          <Text style={styles.placeholderText}>
            {currentUser.name.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}

      <Text style={styles.name} accessibilityRole="header">
        {currentUser.name}
      </Text>
      <Text style={styles.email}>{currentUser.email}</Text>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
        accessibilityRole="button"
        accessibilityLabel="Sair"
        accessibilityHint="Encerra a sessão do usuário atual e volta para a tela de login"
      >
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 32,
    paddingHorizontal: 16,
    backgroundColor: colors.background,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  placeholderAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    color: colors.textPrimary,
  },
  email: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  logoutButton: {
    backgroundColor: colors.danger,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 44,
  },
  logoutText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
});
