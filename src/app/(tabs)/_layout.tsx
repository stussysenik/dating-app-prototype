import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTheme } from '@/design/theme';
import { TYPE } from '@/design/tokens';

export default function TabsLayout() {
  const { theme } = useTheme();

  const icon = (label: string, focused: boolean) => (
    <Text
      style={{
        fontFamily: theme.fontFamily,
        fontSize: TYPE.micro.fontSize,
        letterSpacing: 0.7,
        color: focused ? theme.text : theme.textSubtle,
      }}
    >
      {label}
    </Text>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.canvas,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontFamily: theme.fontFamily,
          fontSize: TYPE.micro.fontSize,
          letterSpacing: TYPE.micro.letterSpacing,
        },
        tabBarActiveTintColor: theme.text,
        tabBarInactiveTintColor: theme.textSubtle,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'discover', tabBarIcon: ({ focused }) => icon('01', focused) }}
      />
      <Tabs.Screen
        name="threads"
        options={{ title: 'threads', tabBarIcon: ({ focused }) => icon('02', focused) }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'profile', tabBarIcon: ({ focused }) => icon('03', focused) }}
      />
    </Tabs>
  );
}
