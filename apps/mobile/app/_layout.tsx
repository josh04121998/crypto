import 'react-native-reanimated';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppProviders } from '../src/providers/AppProviders';
import { SessionGate } from '../src/providers/SessionGate';

export default function RootLayout() {
  return (
    <AppProviders>
      <StatusBar style="light" />
      <SessionGate />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#050816' },
        }}
      />
    </AppProviders>
  );
}
