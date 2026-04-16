import { Platform } from 'react-native';
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';

import { hasSupabaseEnv, supabase } from '../lib/supabase';

export type SessionResult = {
  session: Session;
  user: User;
};

function getEmailRedirectUrl(): string | undefined {
  if (Platform.OS !== 'web') {
    return undefined;
  }

  // Redirect back to the app root after the user clicks the magic link.
  // Supabase appends auth tokens to the URL hash; the client picks them
  // up automatically because detectSessionInUrl is true on web.
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }

  return undefined;
}

export async function requestEmailOtp(email: string) {
  if (!hasSupabaseEnv()) {
    throw new Error(
      'Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to enable email sign-in.',
    );
  }

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: true,
      emailRedirectTo: getEmailRedirectUrl(),
    },
  });

  if (error) {
    throw error;
  }
}

export async function verifyEmailOtp(email: string, token: string): Promise<SessionResult> {
  if (!hasSupabaseEnv()) {
    throw new Error(
      'Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to enable OTP verification.',
    );
  }

  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email',
  });

  if (error || !data.session || !data.user) {
    throw error ?? new Error('Unable to verify the OTP code.');
  }

  return {
    session: data.session,
    user: data.user,
  };
}

export async function getCurrentSession(): Promise<SessionResult | null> {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  if (!data.session || !data.session.user) {
    return null;
  }

  return {
    session: data.session,
    user: data.session.user,
  };
}

export function onAuthStateChange(
  callback: (event: AuthChangeEvent, session: Session | null) => void,
) {
  if (!hasSupabaseEnv()) {
    return {
      data: {
        subscription: {
          unsubscribe() {},
        },
      },
    };
  }

  return supabase.auth.onAuthStateChange(callback);
}

export async function signOut() {
  if (!hasSupabaseEnv()) {
    return;
  }

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}
