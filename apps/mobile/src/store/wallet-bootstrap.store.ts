import { hasWalletSeed } from '../services/wallet-key.service';
import { createWalletBootstrapStore } from './wallet-bootstrap-store.factory';

export type { WalletBootstrapStatus } from './wallet-bootstrap-store.factory';

export const useWalletBootstrapStore = createWalletBootstrapStore({ hasWalletSeed });
