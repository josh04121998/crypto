import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, H1, Paragraph, Separator, Text, XStack, YStack } from 'tamagui';

import { useKeetaHello } from '../../src/features/home/useKeetaHello';
import { useAuthStore } from '../../src/store/auth.store';

export default function HomeScreen() {
  const { data, isLoading, refetch, error } = useKeetaHello();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#050816' }}>
      <YStack flex={1} padding="$5" gap="$4">
        <YStack gap="$2">
          <Text color="$green10" fontSize={13} fontWeight="700">
            Signed in
          </Text>
          <H1 color="white">KeetaCash</H1>
          <Paragraph color="#95A4C6" size="$5">
            {user?.email ? `Authenticated as ${user.email}` : 'Wallet bootstrap is complete.'}
          </Paragraph>
        </YStack>

        <Card backgroundColor="#0D1325" borderColor="#1C2744" borderWidth={1}>
          <Card.Header padding="$4">
            <YStack gap="$3">
              <XStack justifyContent="space-between" alignItems="center">
                <Text color="white" fontSize={18} fontWeight="700">
                  Keeta Test Connection
                </Text>
                <Text color={isLoading ? '#F4C95D' : '#3DDC97'} fontSize={13}>
                  {isLoading ? 'Loading' : 'Ready'}
                </Text>
              </XStack>
              <Paragraph color="#95A4C6">
                This remains our signed-in foundation card until real balances replace it.
              </Paragraph>
            </YStack>
          </Card.Header>

          <Separator borderColor="#1C2744" />

          <Card.Footer padding="$4">
            <YStack gap="$3" width="100%">
              <MetricRow label="Network" value="test" />
              <MetricRow label="Address" value={data?.address ?? 'Not loaded yet'} mono />
              <MetricRow
                label="Chain status"
                value={error ? 'Connection failed' : data ? 'Connected' : 'Waiting'}
              />
              <Button theme="green" onPress={() => refetch()}>
                Refresh Keeta Handshake
              </Button>
              <Button backgroundColor="#0D1325" borderColor="#1C2744" borderWidth={1} onPress={() => signOut()}>
                Sign out
              </Button>
            </YStack>
          </Card.Footer>
        </Card>
      </YStack>
    </SafeAreaView>
  );
}

function MetricRow(props: { label: string; value: string; mono?: boolean }) {
  return (
    <YStack gap="$1">
      <Text color="#95A4C6" fontSize={12}>
        {props.label}
      </Text>
      <Text color="white" fontFamily={props.mono ? '$mono' : '$body'} numberOfLines={1}>
        {props.value}
      </Text>
    </YStack>
  );
}
