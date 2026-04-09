import * as SecureStore from 'expo-secure-store';

const WALLET_SEED_KEY = 'wallet.seed.v1';

export async function saveWalletSeed(seed: string) {
  await SecureStore.setItemAsync(WALLET_SEED_KEY, seed);
}

export async function loadWalletSeed() {
  return SecureStore.getItemAsync(WALLET_SEED_KEY);
}
