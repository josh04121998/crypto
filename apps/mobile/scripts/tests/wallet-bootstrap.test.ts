import assert from 'node:assert/strict';

import { createWalletBootstrapStore } from '../../src/store/wallet-bootstrap-store.factory';
import { runTest } from '../test-utils';

// ---------------------------------------------------------------------------
// a) bootstrapWallet with no seed → status 'missing'
// ---------------------------------------------------------------------------

void runTest('bootstrapWallet: no seed → status missing, isHydrated true', async () => {
  const store = createWalletBootstrapStore({
    hasWalletSeed: async () => false,
  });

  assert.equal(store.getState().status, 'checking', 'initial status should be checking');
  assert.equal(store.getState().isHydrated, false);

  await store.getState().bootstrapWallet();

  assert.equal(store.getState().status, 'missing');
  assert.equal(store.getState().isHydrated, true);
});

// ---------------------------------------------------------------------------
// b) bootstrapWallet with seed → status 'ready'
// ---------------------------------------------------------------------------

void runTest('bootstrapWallet: seed present → status ready, isHydrated true', async () => {
  const store = createWalletBootstrapStore({
    hasWalletSeed: async () => true,
  });

  await store.getState().bootstrapWallet();

  assert.equal(store.getState().status, 'ready');
  assert.equal(store.getState().isHydrated, true);
});

// ---------------------------------------------------------------------------
// c) setReady sets status to 'ready'
// ---------------------------------------------------------------------------

void runTest('setReady: sets status to ready and isHydrated true', () => {
  const store = createWalletBootstrapStore({
    hasWalletSeed: async () => false,
  });

  store.getState().setReady();

  assert.equal(store.getState().status, 'ready');
  assert.equal(store.getState().isHydrated, true);
});

// ---------------------------------------------------------------------------
// d) reset sets status to 'missing'
// ---------------------------------------------------------------------------

void runTest('reset: sets status to missing and isHydrated true', async () => {
  const store = createWalletBootstrapStore({
    hasWalletSeed: async () => true,
  });

  await store.getState().bootstrapWallet();
  assert.equal(store.getState().status, 'ready');

  store.getState().reset();

  assert.equal(store.getState().status, 'missing');
  assert.equal(store.getState().isHydrated, true);
});

// ---------------------------------------------------------------------------
// e) bootstrapWallet error → graceful handling (status 'missing', hydrated)
// ---------------------------------------------------------------------------

void runTest('bootstrapWallet: error in hasWalletSeed → graceful missing status', async () => {
  const store = createWalletBootstrapStore({
    hasWalletSeed: async () => {
      throw new Error('secure store unavailable');
    },
  });

  // Must not throw
  await store.getState().bootstrapWallet();

  assert.equal(store.getState().status, 'missing');
  assert.equal(store.getState().isHydrated, true);
});

// ---------------------------------------------------------------------------
// Extra: verify initial state shape before any action
// ---------------------------------------------------------------------------

void runTest('wallet bootstrap store has correct initial state', () => {
  const store = createWalletBootstrapStore({
    hasWalletSeed: async () => false,
  });

  assert.deepEqual(
    {
      status: store.getState().status,
      isHydrated: store.getState().isHydrated,
    },
    { status: 'checking', isHydrated: false },
  );
});
