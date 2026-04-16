import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Button, Paragraph, Text, YStack } from 'tamagui';

import { KeetaNet } from '@keetacash/keeta';

import { saveWalletSeed } from '../../src/services/wallet-key.service';
import { useWalletBootstrapStore } from '../../src/store/wallet-bootstrap.store';
import { AuthShell } from '../../src/ui/AuthShell';

export default function CreateWalletScreen() {
  const router = useRouter();
  const setReady = useWalletBootstrapStore((state) => state.setReady);

  const [seedPreview, setSeedPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    try {
      setSubmitting(true);
      setError(null);

      const seed = KeetaNet.lib.Account.generateRandomSeed({ asString: true });

      await saveWalletSeed(seed);
      setSeedPreview(seed);
      setReady();
      router.replace('/(app)');
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'We could not create your wallet.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Create wallet"
      title="Create your Keeta wallet"
      description="This creates a new self-custodial wallet on your device and stores the seed securely for this sprint slice."
    >
      <YStack gap="$3">
        <Paragraph color="#95A4C6">
          Recovery and backup UX will be hardened next. For now we are wiring the bootstrap flow and secure local storage.
        </Paragraph>
        {seedPreview ? (
          <YStack gap="$1">
            <Text color="#95A4C6" fontSize={12}>
              Seed stored locally
            </Text>
            <Text color="white" numberOfLines={1}>
              {seedPreview}
            </Text>
          </YStack>
        ) : null}
        {error ? <Text color="#FF8A80">{error}</Text> : null}
        <Button theme="green" disabled={submitting} onPress={handleCreate}>
          {submitting ? 'Creating wallet...' : 'Create wallet'}
        </Button>
      </YStack>
    </AuthShell>
  );
}
