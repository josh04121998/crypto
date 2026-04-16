import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Button, Input, Paragraph, Text, YStack } from 'tamagui';

import { saveWalletSeed } from '../../src/services/wallet-key.service';
import { useWalletBootstrapStore } from '../../src/store/wallet-bootstrap.store';
import { AuthShell } from '../../src/ui/AuthShell';

export default function RecoverWalletScreen() {
  const router = useRouter();
  const setReady = useWalletBootstrapStore((state) => state.setReady);

  const [seed, setSeed] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRecover = async () => {
    if (!seed.trim()) {
      setError('Paste your seed to recover this wallet on the device.');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await saveWalletSeed(seed.trim());
      setReady();
      router.replace('/(app)');
    } catch (recoverError) {
      setError(recoverError instanceof Error ? recoverError.message : 'We could not recover your wallet.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Recover wallet"
      title="Recover an existing wallet"
      description="Paste an existing Keeta seed to restore the wallet on this device for the Sprint 1 bootstrap flow."
    >
      <YStack gap="$3">
        <Input
          autoCapitalize="none"
          autoCorrect={false}
          backgroundColor="#0D1325"
          borderColor="#1C2744"
          color="white"
          multiline
          numberOfLines={4}
          placeholder="Paste seed"
          value={seed}
          onChangeText={setSeed}
        />
        {error ? <Text color="#FF8A80">{error}</Text> : null}
        <Button theme="green" disabled={submitting} onPress={handleRecover}>
          {submitting ? 'Recovering wallet...' : 'Recover wallet'}
        </Button>
        <Paragraph color="#95A4C6" fontSize={12}>
          This temporary recovery screen is intentionally minimal and will be hardened before wider testing.
        </Paragraph>
      </YStack>
    </AuthShell>
  );
}
