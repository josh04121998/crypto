import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';

import { useAuthStore } from '../store/auth.store';
import { useWalletBootstrapStore } from '../store/wallet-bootstrap.store';
import { AppLoadingScreen } from '../ui/AppLoadingScreen';

const AUTH_GROUP = '(auth)';
const ONBOARDING_GROUP = '(onboarding)';
const APP_GROUP = '(app)';

export function SessionGate() {
  const router = useRouter();
  const segments = useSegments();

  const authStatus = useAuthStore((state) => state.status);
  const authHydrated = useAuthStore((state) => state.isHydrated);
  const walletStatus = useWalletBootstrapStore((state) => state.status);
  const walletHydrated = useWalletBootstrapStore((state) => state.isHydrated);
  const bootstrapWallet = useWalletBootstrapStore((state) => state.bootstrapWallet);
  const resetWallet = useWalletBootstrapStore((state) => state.reset);

  useEffect(() => {
    if (!authHydrated) {
      return;
    }

    if (authStatus === 'signed_in') {
      bootstrapWallet();
      return;
    }

    resetWallet();
  }, [authHydrated, authStatus, bootstrapWallet, resetWallet]);

  useEffect(() => {
    if (!authHydrated) {
      return;
    }

    const currentGroup = segments[0];

    if (authStatus === 'signed_out') {
      if (currentGroup !== AUTH_GROUP) {
        router.replace('/(auth)');
      }
      return;
    }

    if (!walletHydrated || walletStatus === 'checking') {
      return;
    }

    if (walletStatus === 'missing') {
      if (currentGroup !== ONBOARDING_GROUP) {
        router.replace('/(onboarding)');
      }
      return;
    }

    if (walletStatus === 'ready' && currentGroup !== APP_GROUP) {
      router.replace('/(app)');
    }
  }, [authHydrated, authStatus, router, segments, walletHydrated, walletStatus]);

  if (!authHydrated || (authStatus === 'signed_in' && (!walletHydrated || walletStatus === 'checking'))) {
    return <AppLoadingScreen />;
  }

  return null;
}
