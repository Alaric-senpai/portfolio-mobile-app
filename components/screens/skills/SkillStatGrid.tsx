import { View, Text } from 'react-native'
import React from 'react'
import BaseView from '@/components/common/BaseView'
import SectionHeader from '@/components/common/SectionHeader'

const skillStats = [
  { id: '1', label: 'Total Skills', value: 25 },
  { id: '2', label: 'Frontend', value: 10 },
  { id: '3', label: 'Backend', value: 8 },
  { id: '4', label: 'Tools', value: 7 },
]

export default function SkillStatsGrid() {
  return (
    <BaseView>
      <SectionHeader title="Skill Summary" />
      <View className="flex-row flex-wrap justify-between gap-3 mt-2">
        {skillStats.map(stat => (
          <View
            key={stat.id}
            className="bg-gray-800 rounded-lg p-4 w-[48%]"
          >
            <Text className="text-gray-300 text-sm">{stat.label}</Text>
            <Text className="text-white text-xl font-bold mt-1">{stat.value}</Text>
          </View>
        ))}
      </View>
    </BaseView>
  )
}
