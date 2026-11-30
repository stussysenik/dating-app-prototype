import { Suspense, use } from 'react';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { DatabaseBoundary } from '@/components/database-boundary';
import { sqliteReady } from '@/db/client';
import { ThemeProvider, useTheme } from '@/design/theme';

function Root() {
  use(sqliteReady);
  const { theme } = useTheme();
  return (
    <DatabaseBoundary>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.canvas },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat/[id]" />
      </Stack>
    </DatabaseBoundary>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <View style={{ flex: 1 }}>
        <Suspense fallback={null}>
          <Root />
        </Suspense>
      </View>
    </ThemeProvider>
  );
}
