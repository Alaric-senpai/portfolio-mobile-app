import React from 'react';
import { Tabs } from 'expo-router';
import MyTabBar from '@/components/common/TabBar';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <MyTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ headerShown: false, title: 'Home' }} />
      <Tabs.Screen name="skills" options={{ headerShown: false, title: 'Skills' }} />
      <Tabs.Screen name="experience" options={{ headerShown: false, title: 'Experience' }} />
      <Tabs.Screen name="projects" options={{ headerShown: false, title: 'Projects' }} />
      <Tabs.Screen name="settings" options={{ headerShown: false, title: 'Settings' }} />
    </Tabs>
  );
}
