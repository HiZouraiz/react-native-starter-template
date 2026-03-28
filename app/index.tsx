import { Redirect } from 'expo-router';
import { useAuthStore } from '@/stores/useAuthStore';

/**
 * Root index — redirects to the appropriate route based on auth state.
 * Authenticated users land on the main tab navigator.
 * Unauthenticated users are sent to the login screen.
 */
export default function Index() {
  const { session } = useAuthStore();

  if (session) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(auth)/login" />;
}
