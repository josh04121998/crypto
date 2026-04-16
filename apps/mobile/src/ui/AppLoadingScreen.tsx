import { SafeAreaView } from 'react-native-safe-area-context';
import { Paragraph, Spinner, Text, YStack } from 'tamagui';

export function AppLoadingScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#050816' }}>
      <YStack flex={1} alignItems="center" justifyContent="center" gap="$4" padding="$5">
        <Text color="$green10" fontSize={14} fontWeight="700">
          KeetaCash
        </Text>
        <Spinner size="large" color="$green10" />
        <Paragraph color="#95A4C6" textAlign="center">
          Restoring your session and wallet state.
        </Paragraph>
      </YStack>
    </SafeAreaView>
  );
}
