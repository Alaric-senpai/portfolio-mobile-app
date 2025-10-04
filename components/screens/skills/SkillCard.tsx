import { View, Text } from 'react-native'
import React from 'react'

export default function SkillCard({ name, level, years }: { name: string; level: string; years: number }) {
  return (
    <View className="bg-gray-800 rounded-lg p-4 w-[48%] mb-3">
      <Text className="text-white font-semibold text-lg">{name}</Text>
      <Text className="text-emerald-400 text-sm mt-1">{level}</Text>
      <Text className="text-gray-400 text-xs mt-1">{years} yrs</Text>
    </View>
  )
}
