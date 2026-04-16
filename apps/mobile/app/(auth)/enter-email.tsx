import { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { Button, Input, Paragraph, Text, YStack } from 'tamagui';

import { useAuthStore } from '../../src/store/auth.store';
import { AuthShell } from '../../src/ui/AuthShell';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnterEmailScreen() {
  const router = useRouter();
  const requestOtp = useAuthStore((state) => state.requestOtp);
  const pendingEmail = useAuthStore((state) => state.pendingEmail);

  const [email, setEmail] = useState(pendingEmail ?? '');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleContinue = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError('Enter your email address to continue.');
      return;
    }

    if (!EMAIL_RE.test(normalizedEmail)) {
      setError('Enter a valid email address (e.g. you@example.com).');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await requestOtp(normalizedEmail);
      router.push('/(auth)/verify-otp');
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'We could not send your sign-in link. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Sign in"
      title="Enter your email"
      description="We will send a sign-in link to your email."
    >
      <YStack gap="$3">
        <Input
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          accessibilityLabel="Email address"
          backgroundColor="#0D1325"
          borderColor="#1C2744"
          color="white"
          keyboardType="email-address"
          placeholder="you@example.com"
          testID="auth-email-input"
          value={email}
          onChangeText={setEmail}
        />
        {error ? <Text color="#FF8A80">{error}</Text> : null}
        <Button testID="auth-send-code-button" theme="green" disabled={submitting || !email.trim()} onPress={handleContinue}>
          {submitting ? 'Sending link...' : 'Send sign-in link'}
        </Button>
        <Link href="/(auth)" asChild>
          <Button chromeless>
            Back
          </Button>
        </Link>
      </YStack>
    </AuthShell>
  );
}
