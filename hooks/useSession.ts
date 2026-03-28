import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/useAuthStore';

/**
 * Bootstraps the Supabase auth session on app launch and subscribes to
 * session changes (token refresh, sign out from another device, etc.).
 *
 * Call this hook once at the root layout level.
 */
export function useSession() {
  const { setSession } = useAuthStore();

  useEffect(() => {
    // Hydrate session from storage on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Subscribe to future auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setSession]);
}
