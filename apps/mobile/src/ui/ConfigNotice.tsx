import { Paragraph, Text, YStack } from 'tamagui';

type ConfigNoticeProps = {
  title: string;
  body: string;
};

export function ConfigNotice({ title, body }: ConfigNoticeProps) {
  return (
    <YStack gap="$2" padding="$3" backgroundColor="#1A1020" borderColor="#5B2C6F" borderWidth={1} borderRadius="$4">
      <Text color="#F4C95D" fontSize={13} fontWeight="700">
        {title}
      </Text>
      <Paragraph color="#E3D7F3" fontSize={13}>
        {body}
      </Paragraph>
    </YStack>
  );
}
