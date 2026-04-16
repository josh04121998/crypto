import { Platform } from 'react-native';

const WALLET_SEED_KEY = 'wallet.seed.v1';

function getSecureStore() {
  if (Platform.OS === 'web') {
    return {
      getItemAsync: (key: string) => Promise.resolve(localStorage.getItem(key)),
      setItemAsync: (key: string, value: string) => {
        localStorage.setItem(key, value);
        return Promise.resolve();
      },
      deleteItemAsync: (key: string) => {
        localStorage.removeItem(key);
        return Promise.resolve();
      },
    };
  }

  return require('expo-secure-store') as typeof import('expo-secure-store');
}

export async function saveWalletSeed(seed: string) {
  await getSecureStore().setItemAsync(WALLET_SEED_KEY, seed);
}

export async function loadWalletSeed() {
  return getSecureStore().getItemAsync(WALLET_SEED_KEY);
}

export async function hasWalletSeed() {
  const seed = await loadWalletSeed();
  return Boolean(seed);
}

export async function clearWalletSeed() {
  await getSecureStore().deleteItemAsync(WALLET_SEED_KEY);
}
