import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Surface, useTheme } from 'react-native-paper';
import { useAuthStore } from '../../src/store/authStore';

export default function HomeScreen() {
  const theme = useTheme();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await logout();
      // Navigation will be handled by the auth store and root layout
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Surface style={[styles.surface, { backgroundColor: theme.colors.surface }]} elevation={2}>
        <View style={styles.content}>
          <Text variant="headlineMedium" style={styles.title}>
            Welcome to PostIt!
          </Text>
          
          <Text variant="bodyLarge" style={styles.subtitle}>
            Hello, {user?.email}!
          </Text>
          
          <Text variant="bodyMedium" style={styles.description}>
            You have successfully logged in. This is your protected home screen.
          </Text>

          <Button
            mode="contained"
            onPress={handleLogout}
            style={styles.logoutButton}
            icon="logout"
          >
            Sign Out
          </Button>
        </View>
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  surface: {
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 20,
  },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
});