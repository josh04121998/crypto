import { PropsWithChildren, useEffect } from 'react';

import { onAuthStateChange } from '../services/supabase-auth.service';
import { useAuthStore } from '../store/auth.store';
import { useWalletBootstrapStore } from '../store/wallet-bootstrap.store';

export function AuthProvider({ children }: PropsWithChildren) {
  const bootstrapSession = useAuthStore((state) => state.bootstrapSession);
  const setSession = useAuthStore((state) => state.setSession);
  const resetWallet = useWalletBootstrapStore((state) => state.reset);

  useEffect(() => {
    bootstrapSession();

    const { data } = onAuthStateChange((_event, session) => {
      setSession(session, session?.user ?? null);

      if (!session) {
        resetWallet();
      }
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [bootstrapSession, resetWallet, setSession]);

  return children;
}
