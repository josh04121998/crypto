import assert from 'node:assert/strict';

import { createAuthStore } from '../../src/store/auth-store.factory';
import { runTest } from '../test-utils';

// ---------------------------------------------------------------------------
// Shared fake data
// ---------------------------------------------------------------------------

const fakeSession = {
  access_token: 'tok-abc',
  user: { id: 'u-1', email: 'alice@example.com' },
} as never;

const fakeUser = { id: 'u-1', email: 'alice@example.com' } as never;

// ---------------------------------------------------------------------------
// a) Full sign-in journey
// ---------------------------------------------------------------------------

void runTest('full sign-in journey: bootstrap → requestOtp → verifyOtp → signed_in', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async (_email) => {},
    verifyEmailOtp: async (_email, _token) => ({ session: fakeSession, user: fakeUser }),
    signOut: async () => {},
  });

  // Bootstrap with no session — should land on signed_out
  await store.getState().bootstrapSession();
  assert.equal(store.getState().status, 'signed_out');
  assert.equal(store.getState().isHydrated, true);

  // Request OTP — pendingEmail should be set
  await store.getState().requestOtp('  Alice@Example.com ');
  assert.equal(store.getState().pendingEmail, 'alice@example.com');
  assert.equal(store.getState().status, 'signed_out', 'status must not change after requestOtp');

  // Verify OTP — should be signed in
  await store.getState().verifyOtp('Alice@Example.com', ' 123456 ');
  assert.equal(store.getState().status, 'signed_in');
  assert.equal(store.getState().pendingEmail, null);
  assert.ok(store.getState().session !== null, 'session must be populated');
  assert.ok(store.getState().user !== null, 'user must be populated');
});

// ---------------------------------------------------------------------------
// b) Sign-out clears everything
// ---------------------------------------------------------------------------

void runTest('sign-out clears session, user, and pendingEmail', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => ({ session: fakeSession, user: fakeUser }),
    signOut: async () => {},
  });

  await store.getState().bootstrapSession();
  await store.getState().requestOtp('alice@example.com');
  await store.getState().verifyOtp('alice@example.com', '123456');
  assert.equal(store.getState().status, 'signed_in');

  await store.getState().signOut();

  assert.deepEqual(
    {
      status: store.getState().status,
      session: store.getState().session,
      user: store.getState().user,
      pendingEmail: store.getState().pendingEmail,
    },
    { status: 'signed_out', session: null, user: null, pendingEmail: null },
  );
});

// ---------------------------------------------------------------------------
// c) Failed OTP verification does not change state
// ---------------------------------------------------------------------------

void runTest('failed verifyOtp does not change status or clear pendingEmail', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => {
      throw new Error('invalid otp');
    },
    signOut: async () => {},
  });

  await store.getState().bootstrapSession();
  await store.getState().requestOtp('alice@example.com');

  const statusBefore = store.getState().status;
  const pendingBefore = store.getState().pendingEmail;

  await assert.rejects(() => store.getState().verifyOtp('alice@example.com', '000000'), {
    message: 'invalid otp',
  });

  assert.equal(store.getState().status, statusBefore, 'status must be unchanged after failed verify');
  assert.equal(store.getState().pendingEmail, pendingBefore, 'pendingEmail must be preserved after failed verify');
  assert.equal(store.getState().session, null);
  assert.equal(store.getState().user, null);
});

// ---------------------------------------------------------------------------
// d) Bootstrap with existing session goes directly to signed_in
// ---------------------------------------------------------------------------

void runTest('bootstrap with existing session sets signed_in immediately', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => ({ session: fakeSession, user: fakeUser }),
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => {
      throw new Error('not used');
    },
    signOut: async () => {},
  });

  await store.getState().bootstrapSession();

  assert.equal(store.getState().status, 'signed_in');
  assert.equal(store.getState().isHydrated, true);
  assert.ok(store.getState().session !== null, 'session must be populated');
  assert.ok(store.getState().user !== null, 'user must be populated');
});

// ---------------------------------------------------------------------------
// e) Concurrent OTP requests — last one wins
// ---------------------------------------------------------------------------

void runTest('concurrent requestOtp calls: pendingEmail reflects last call', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => {
      throw new Error('not used');
    },
    signOut: async () => {},
  });

  // Fire both concurrently — no await between them
  const first = store.getState().requestOtp('first@example.com');
  const second = store.getState().requestOtp('second@example.com');
  await Promise.all([first, second]);

  // Both complete; the store should hold the second email because it resolved last
  assert.equal(store.getState().pendingEmail, 'second@example.com');
});

// ---------------------------------------------------------------------------
// f) setSession from auth state listener (AuthProvider pattern)
// ---------------------------------------------------------------------------

void runTest('setSession with session → signed_in; with null → signed_out', () => {
  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => {
      throw new Error('not used');
    },
    signOut: async () => {},
  });

  store.getState().setSession(fakeSession, fakeUser);
  assert.equal(store.getState().status, 'signed_in');
  assert.equal(store.getState().isHydrated, true);
  assert.ok(store.getState().session !== null);
  assert.ok(store.getState().user !== null);

  store.getState().setSession(null, null);
  assert.equal(store.getState().status, 'signed_out');
  assert.equal(store.getState().session, null);
  assert.equal(store.getState().user, null);
});

// ---------------------------------------------------------------------------
// g) Email normalisation — trim + lowercase throughout
// ---------------------------------------------------------------------------

void runTest('email is trimmed and lowercased in requestOtp', async () => {
  const receivedEmails: string[] = [];

  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async (email) => {
      receivedEmails.push(email);
    },
    verifyEmailOtp: async () => {
      throw new Error('not used');
    },
    signOut: async () => {},
  });

  await store.getState().requestOtp('  ALICE@Example.COM  ');

  assert.equal(receivedEmails[0], 'alice@example.com');
  assert.equal(store.getState().pendingEmail, 'alice@example.com');
});

void runTest('email is trimmed and lowercased when passed to verifyEmailOtp', async () => {
  const receivedEmails: string[] = [];
  const receivedTokens: string[] = [];

  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async () => {},
    verifyEmailOtp: async (email, token) => {
      receivedEmails.push(email);
      receivedTokens.push(token);
      return { session: fakeSession, user: fakeUser };
    },
    signOut: async () => {},
  });

  await store.getState().verifyOtp('  ALICE@Example.COM  ', '  654321  ');

  assert.equal(receivedEmails[0], 'alice@example.com');
  assert.equal(receivedTokens[0], '654321');
});
