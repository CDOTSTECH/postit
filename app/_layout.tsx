import { useEffect } from 'react';
import { Slot, router } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore, initializeAuthObserver } from '../src/store/authStore';

export default function RootLayout() {
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    // Initialize Firebase auth observer
    initializeAuthObserver();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace('/(app)/home');
      } else {
        router.replace('/(auth)/login');
      }
    }
  }, [isAuthenticated, isLoading]);

  return (
    <PaperProvider>
      <StatusBar style="auto" />
      <Slot />
    </PaperProvider>
  );
}