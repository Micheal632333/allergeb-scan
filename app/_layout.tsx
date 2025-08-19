import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerTitle: 'Allergen Scan' }}>
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="scan" options={{ title: 'Scan' }} />
      </Stack>
    </QueryClientProvider>
  );
}
