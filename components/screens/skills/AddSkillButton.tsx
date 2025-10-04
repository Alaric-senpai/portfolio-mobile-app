import { Pressable, Text } from 'react-native'
import React from 'react'
import { Plus } from 'lucide-react-native'

export default function AddButton({ label = 'Add Skill', onPress }: { label?: string; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-emerald-600 flex-row items-center justify-center py-3 rounded-xl mt-4"
    >
      <Plus size={18} color="white" />
      <Text className="text-white ml-2 font-medium">{label}</Text>
    </Pressable>
  )
}
