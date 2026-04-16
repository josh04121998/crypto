import { Link } from 'expo-router';
import { Button, Paragraph, YStack } from 'tamagui';

import { AuthShell } from '../../src/ui/AuthShell';

export default function WalletChoiceScreen() {
  return (
    <AuthShell
      eyebrow="Wallet"
      title="Set up your wallet"
      description="Your KeetaCash account is ready. Now create or recover the self-custodial wallet that will hold and sign funds."
    >
      <YStack gap="$3">
        <Link href="/(onboarding)/create-wallet" asChild>
          <Button theme="green">Create new wallet</Button>
        </Link>
        <Link href="/(onboarding)/recover-wallet" asChild>
          <Button backgroundColor="#0D1325" borderColor="#1C2744" borderWidth={1}>
            Recover existing wallet
          </Button>
        </Link>
        <Paragraph color="#95A4C6" fontSize={12}>
          Wallet setup is required before entering the app shell in Sprint 1.
        </Paragraph>
      </YStack>
    </AuthShell>
  );
}
