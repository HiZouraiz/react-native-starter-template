import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';
import type { Database } from '@/types/supabase';

/**
 * Supabase client configured for React Native / Expo.
 *
 * Environment variables are validated at startup (see lib/env.ts).
 * Replace the Database generic with the auto-generated type from:
 *   pnpm supabase:types
 */

const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl as string
  ?? process.env.EXPO_PUBLIC_SUPABASE_URL as string;

const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey as string
  ?? process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    '[Supabase] Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY. ' +
    'Copy .env.example to .env and fill in your project credentials.'
  );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Persist the session across app restarts using AsyncStorage
    storage: undefined, // TODO: replace with AsyncStorage adapter from @supabase/async-storage-adapter
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
