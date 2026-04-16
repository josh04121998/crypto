import { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { H1, Paragraph, Text, YStack } from 'tamagui';

type AuthShellProps = PropsWithChildren<{
  eyebrow: string;
  title: string;
  description: string;
}>;

export function AuthShell({ eyebrow, title, description, children }: AuthShellProps) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#050816' }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.select({ ios: 'padding', default: undefined })}
      >
        <YStack flex={1} justifyContent="space-between" padding="$5">
          <YStack gap="$3">
            <Text color="$green10" fontSize={13} fontWeight="700">
              {eyebrow}
            </Text>
            <H1 color="white">{title}</H1>
            <Paragraph color="#95A4C6" size="$5">
              {description}
            </Paragraph>
          </YStack>

          <YStack gap="$4">{children}</YStack>
        </YStack>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
