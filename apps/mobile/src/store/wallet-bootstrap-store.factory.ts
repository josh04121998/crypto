import { create, type StoreApi, type UseBoundStore } from 'zustand';

export type WalletBootstrapStatus = 'checking' | 'missing' | 'ready';

export type WalletBootstrapState = {
  status: WalletBootstrapStatus;
  isHydrated: boolean;
  bootstrapWallet: () => Promise<void>;
  setReady: () => void;
  reset: () => void;
};

export type WalletBootstrapDependencies = {
  hasWalletSeed: () => Promise<boolean>;
};

export function createWalletBootstrapStore(
  dependencies: WalletBootstrapDependencies,
): UseBoundStore<StoreApi<WalletBootstrapState>> {
  return create<WalletBootstrapState>((set) => ({
    status: 'checking',
    isHydrated: false,
    bootstrapWallet: async () => {
      try {
        const ready = await dependencies.hasWalletSeed();
        set({
          status: ready ? 'ready' : 'missing',
          isHydrated: true,
        });
      } catch {
        set({
          status: 'missing',
          isHydrated: true,
        });
      }
    },
    setReady: () =>
      set({
        status: 'ready',
        isHydrated: true,
      }),
    reset: () =>
      set({
        status: 'missing',
        isHydrated: true,
      }),
  }));
}
