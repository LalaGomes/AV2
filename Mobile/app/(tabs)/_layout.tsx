import { Tabs } from 'expo-router';
import React from 'react';
// import { HapticTab } from '@/components/haptic-tab'; // <--- REMOVA ESTA LINHA
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        // tabBarButton: HapticTab, // <--- REMOVA ESTA PROPRIEDADE
      }}>
      {/* ... (Restante do seu código) ... */}
    </Tabs>
  );
}