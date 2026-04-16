import { Link } from 'expo-router';
import { Button, Paragraph, Text, YStack } from 'tamagui';

import { hasSupabaseEnv } from '../../src/lib/supabase';
import { ConfigNotice } from '../../src/ui/ConfigNotice';
import { AuthShell } from '../../src/ui/AuthShell';

export default function WelcomeScreen() {
  const isConfigured = hasSupabaseEnv();

  return (
    <AuthShell
      eyebrow="Account"
      title="Welcome to KeetaCash"
      description="Sign in with email to create your KeetaCash account. Wallet setup comes right after this step."
    >
      <YStack gap="$3">
        {!isConfigured ? (
          <ConfigNotice
            title="Supabase envs missing"
            body="Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to enable the email sign-in flow."
          />
        ) : null}
        <Paragraph color="#95A4C6">
          We use a simple magic-link flow for Sprint 1 so we can move fast without compromising account recovery basics.
        </Paragraph>
        {isConfigured ? (
          <Link href="/(auth)/enter-email" asChild>
            <Button theme="green">Continue with email</Button>
          </Link>
        ) : (
          <Button theme="green" disabled>Continue with email</Button>
        )}
        <Text color="#95A4C6" fontSize={12}>
          Username, KYC, and card eligibility come after the wallet bootstrap slice.
        </Text>
      </YStack>
    </AuthShell>
  );
}
