import assert from 'node:assert/strict';

import { createAuthStore } from '../../src/store/auth-store.factory';
import { runTest } from '../test-utils';

void runTest('auth store bootstraps a signed-out session when no session exists', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => {
      throw new Error('not used');
    },
    signOut: async () => {},
  });

  await store.getState().bootstrapSession();

  assert.deepEqual(
    {
      status: store.getState().status,
      session: store.getState().session,
      user: store.getState().user,
      isHydrated: store.getState().isHydrated,
    },
    {
      status: 'signed_out',
      session: null,
      user: null,
      isHydrated: true,
    },
  );
});

void runTest('auth store supports the email otp journey end to end', async () => {
  const calls: string[] = [];
  const fakeSession = { access_token: 'token', user: { id: 'user-1', email: 'user@example.com' } } as never;
  const fakeUser = { id: 'user-1', email: 'user@example.com' } as never;

  const store = createAuthStore({
    getCurrentSession: async () => null,
    requestEmailOtp: async (email) => {
      calls.push(`request:${email}`);
    },
    verifyEmailOtp: async (email, token) => {
      calls.push(`verify:${email}:${token}`);
      return {
        session: fakeSession,
        user: fakeUser,
      };
    },
    signOut: async () => {
      calls.push('signout');
    },
  });

  await store.getState().requestOtp('  User@Example.com ');
  assert.equal(store.getState().pendingEmail, 'user@example.com');

  await store.getState().verifyOtp(' User@Example.com ', ' 123456 ');
  assert.equal(store.getState().status, 'signed_in');
  assert.equal(store.getState().pendingEmail, null);
  assert.equal(store.getState().user?.email, 'user@example.com');

  await store.getState().signOut();
  assert.equal(store.getState().status, 'signed_out');
  assert.equal(store.getState().session, null);
  assert.equal(store.getState().user, null);

  assert.deepEqual(calls, [
    'request:user@example.com',
    'verify:user@example.com:123456',
    'signout',
  ]);
});

void runTest('auth store marks hydration complete when bootstrap fails', async () => {
  const store = createAuthStore({
    getCurrentSession: async () => {
      throw new Error('supabase down');
    },
    requestEmailOtp: async () => {},
    verifyEmailOtp: async () => {
      throw new Error('not used');
    },
    signOut: async () => {},
  });

  await store.getState().bootstrapSession();

  assert.equal(store.getState().status, 'signed_out');
  assert.equal(store.getState().isHydrated, true);
});
