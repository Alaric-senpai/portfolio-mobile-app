// components/screens/home/QuickActions.tsx
import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { PlusCircle, Rocket, Star } from 'lucide-react-native'
import SectionHeader from '@/components/common/SectionHeader'

export default function QuickActions() {
  const actions = [
    { id: '1', label: 'Add Project', icon: <PlusCircle size={20} color="#10b981" />, onPress: () => {/* nav to project form */} },
    { id: '2', label: 'Add Skill', icon: <Star size={20} color="#10b981" />, onPress: () => {/* nav to skill form */} },
    { id: '3', label: 'Publish', icon: <Rocket size={20} color="#10b981" />, onPress: () => {/* trigger publish sync */} },
  ]

  return (
    <View className="mt-6">
        <SectionHeader title="Quick Actions" subtitle="What do you want to do?" />
      <View className="flex-row justify-between">
        {actions.map(a => (
          <Pressable 
            key={a.id}
            onPress={a.onPress}
            className="flex-1 bg-gray-800 rounded-xl p-4 mx-1 items-center"
          >
            {a.icon}
            <Text className="text-gray-200 mt-2 text-sm font-medium">{a.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}
