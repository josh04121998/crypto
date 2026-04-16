import { useState } from 'react';
import { Redirect } from 'expo-router';
import { Button, Paragraph, Spinner, Text, YStack } from 'tamagui';

import { useAuthStore } from '../../src/store/auth.store';
import { AuthShell } from '../../src/ui/AuthShell';

export default function VerifyOtpScreen() {
  const pendingEmail = useAuthStore((state) => state.pendingEmail);
  const authStatus = useAuthStore((state) => state.status);
  const requestOtp = useAuthStore((state) => state.requestOtp);

  const [error, setError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  if (!pendingEmail) {
    return <Redirect href="/(auth)/enter-email" />;
  }

  // The magic-link redirect fires onAuthStateChange automatically.
  // SessionGate will route the user once authStatus flips to 'signed_in'.
  if (authStatus === 'signed_in') {
    return <Redirect href="/(onboarding)" />;
  }

  const handleResend = async () => {
    try {
      setResending(true);
      setError(null);
      await requestOtp(pendingEmail);
    } catch (resendError) {
      setError(resendError instanceof Error ? resendError.message : 'We could not resend your email.');
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Verify"
      title="Check your email"
      description={`We sent a sign-in link to ${pendingEmail}. Click the link in your email to continue.`}
    >
      <YStack gap="$3" alignItems="center">
        <Spinner size="large" color="$green10" />
        <Paragraph color="#95A4C6" textAlign="center">
          Waiting for you to click the link...
        </Paragraph>
        {error ? <Text color="#FF8A80">{error}</Text> : null}
        <Button testID="auth-resend-code-button" chromeless disabled={resending} onPress={handleResend}>
          {resending ? 'Resending...' : 'Resend email'}
        </Button>
        <Paragraph color="#95A4C6" fontSize={12} textAlign="center">
          This page will update automatically once you click the link in your email.
        </Paragraph>
      </YStack>
    </AuthShell>
  );
}
