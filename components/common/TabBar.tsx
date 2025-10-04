import React from 'react';
import { View, Platform, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLinkBuilder, useTheme } from '@react-navigation/native';
import { Text } from '@react-navigation/elements';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Home, Settings, Briefcase, Folder, Star } from 'lucide-react-native';
import { cn } from '@/lib/utils';

const ICONS: Record<string, React.ElementType> = {
  index: Home,
  skills: Star,
  experience: Briefcase,
  projects: Folder,
  settings: Settings,
};

export default function MyTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const { buildHref } = useLinkBuilder();

  return (
    <View
        className='bg-background'
      style={{
        flexDirection: 'row',
        paddingBottom: bottom,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        elevation: 4,
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel ??
          options.title ??
          route.name;

        const isFocused = state.index === index;
        const Icon = ICONS[route.name] || Home;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: Platform.OS === 'ios' ? 10 : 8,
            }}
          >
            <View className={cn(
                'rounded-full p-3 items-center justify-center gap-2',
                isFocused ? 'bg-emerald-400 overflow-hidden' : null 
            )}>
                <Icon
                size={22}
                color={isFocused ? '#ffffff' : colors.text}
                strokeWidth={isFocused ? 2.4 : 1.8}
                />
                {!isFocused &&
                        <Text
                        style={{
                            fontSize: 9,
                            marginTop: 2,
                            color: isFocused ? colors.primary : colors.text,
                            display: isFocused ? 'none' : 'flex',
                        }}
                        >
                        {label as string}
                        </Text>

                }

            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
