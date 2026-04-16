import type { Session, User } from '@supabase/supabase-js';
import { create, type StoreApi, type UseBoundStore } from 'zustand';

export type AuthStatus = 'loading' | 'signed_out' | 'signed_in';

export type AuthState = {
  status: AuthStatus;
  session: Session | null;
  user: User | null;
  isHydrated: boolean;
  pendingEmail: string | null;
  bootstrapSession: () => Promise<void>;
  requestOtp: (email: string) => Promise<void>;
  verifyOtp: (email: string, token: string) => Promise<void>;
  signOut: () => Promise<void>;
  setSession: (session: Session | null, user: User | null) => void;
  clearPendingEmail: () => void;
};

export type SessionResult = {
  session: Session;
  user: User;
};

export type AuthStoreDependencies = {
  getCurrentSession: () => Promise<SessionResult | null>;
  requestEmailOtp: (email: string) => Promise<void>;
  verifyEmailOtp: (email: string, token: string) => Promise<SessionResult>;
  signOut: () => Promise<void>;
};

export function createAuthStore(
  dependencies: AuthStoreDependencies,
): UseBoundStore<StoreApi<AuthState>> {
  return create<AuthState>((set) => ({
    status: 'loading',
    session: null,
    user: null,
    isHydrated: false,
    pendingEmail: null,
    bootstrapSession: async () => {
      try {
        const result = await dependencies.getCurrentSession();

        set({
          status: result ? 'signed_in' : 'signed_out',
          session: result?.session ?? null,
          user: result?.user ?? null,
          isHydrated: true,
        });
      } catch {
        set({
          status: 'signed_out',
          session: null,
          user: null,
          isHydrated: true,
        });
      }
    },
    requestOtp: async (email) => {
      const normalizedEmail = email.trim().toLowerCase();
      await dependencies.requestEmailOtp(normalizedEmail);
      set({ pendingEmail: normalizedEmail });
    },
    verifyOtp: async (email, token) => {
      const result = await dependencies.verifyEmailOtp(email.trim().toLowerCase(), token.trim());

      set({
        status: 'signed_in',
        session: result.session,
        user: result.user,
        pendingEmail: null,
      });
    },
    signOut: async () => {
      await dependencies.signOut();
      set({
        status: 'signed_out',
        session: null,
        user: null,
        pendingEmail: null,
      });
    },
    setSession: (session, user) =>
      set({
        status: session && user ? 'signed_in' : 'signed_out',
        session,
        user,
        isHydrated: true,
      }),
    clearPendingEmail: () => set({ pendingEmail: null }),
  }));
}
