import { View, Text } from 'react-native'
import React from 'react'
import BaseView from '@/components/common/BaseView'
import SectionHeader from '@/components/common/SectionHeader'
import { Card, CardContent } from '@/components/ui/card'
import { Text as UIText } from '@/components/ui/text'
import { Icon } from '@/components/ui/icon'
import { TrendingUp, Users, Award, Clock, type LucideIcon } from 'lucide-react-native'

const stats = [
  { id: '1', title: 'Projects', value: 24, icon: TrendingUp },
//   { id: '2', title: 'Clients', value: 18, icon: Users },
//   { id: '3', title: 'Awards', value: 12, icon: Award },
  { id: '4', title: 'Experience (yrs)', value: 5, icon: Clock },
]

export default function StatsGrid() {
  return (
    <BaseView className="p-4">
      <SectionHeader title="Overview" />
      <View className="flex-row flex-wrap justify-between mt-2">
        {stats.map(stat => (
          <StatCard 
            key={stat.id} 
            title={stat.title} 
            value={stat.value} 
            icon={stat.icon}
          />
        ))}
      </View>
    </BaseView>
  )
}

function StatCard({ title, value, icon: IconComponent }: { 
  title: string; 
  value: number; 
  icon: LucideIcon;
}) {
  return (
    <Card className="mb-4 p-0 bg-card border-border" style={{ width: '48%' }}>
      <CardContent className="p-4">
        <View className="flex-row items-center justify-between mb-3">
          <View className="bg-primary/10 p-2 rounded-lg">
            <Icon 
              as={IconComponent} 
              className="text-primary h-4 w-4" 
            />
          </View>
        </View>
        <UIText variant="muted" className="mb-2">
          {title}
        </UIText>
        <UIText variant="h3" className="text-foreground">
          {value}
        </UIText>
      </CardContent>
    </Card>
  )
}
