import assert from 'node:assert/strict';

import { resolveEnvValue } from '../../src/lib/env-resolver';
import { runTest } from '../test-utils';

void runTest('resolveEnvValue prefers Expo extra values when present', () => {
  const value = resolveEnvValue({
    extraValue: 'https://project.supabase.co',
    fallback: 'fallback',
  });

  assert.equal(value, 'https://project.supabase.co');
});

void runTest('resolveEnvValue falls back to inlined value when extra is empty', () => {
  const value = resolveEnvValue({
    extraValue: '',
    inlinedValue: 'https://inlined.supabase.co',
    fallback: 'fallback',
  });

  assert.equal(value, 'https://inlined.supabase.co');
});

void runTest('resolveEnvValue returns fallback when both sources are empty', () => {
  const value = resolveEnvValue({
    extraValue: '   ',
    inlinedValue: '   ',
    fallback: 'fallback',
  });

  assert.equal(value, 'fallback');
});

void runTest('resolveEnvValue returns empty string when no sources and no fallback', () => {
  const value = resolveEnvValue({});

  assert.equal(value, '');
});
