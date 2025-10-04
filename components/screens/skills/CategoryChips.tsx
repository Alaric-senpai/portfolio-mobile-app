import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import BaseView from '@/components/common/BaseView'
import SectionHeader from '@/components/common/SectionHeader'

const categories = ['All', 'Frontend', 'Backend', 'Tools', 'Design']

export default function CategoryChips() {
  const [active, setActive] = useState('All')

  return (
    <BaseView>
      <SectionHeader title="Categories" />
      <View className="flex-row flex-wrap gap-2 mt-2">
        {categories.map(cat => (
          <Pressable
            key={cat}
            onPress={() => setActive(cat)}
            className={`px-3 py-1 rounded-full ${
              active === cat ? 'bg-emerald-600' : 'bg-gray-800'
            }`}
          >
            <Text
              className={`text-sm ${
                active === cat ? 'text-white' : 'text-gray-400'
              }`}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </View>
    </BaseView>
  )
}
