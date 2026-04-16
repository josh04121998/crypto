import {
  getCurrentSession,
  requestEmailOtp,
  signOut as signOutRequest,
  verifyEmailOtp,
} from '../services/supabase-auth.service';
import { createAuthStore, type AuthStoreDependencies } from './auth-store.factory';

const defaultDependencies: AuthStoreDependencies = {
  getCurrentSession,
  requestEmailOtp,
  verifyEmailOtp,
  signOut: signOutRequest,
};

export const useAuthStore = createAuthStore(defaultDependencies);
