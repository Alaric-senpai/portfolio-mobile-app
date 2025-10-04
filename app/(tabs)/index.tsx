import { ScrollView } from 'react-native'
import React from 'react'
import Container from '@/components/common/Container'
import Header from '@/components/common/Header'
import StatsGrid from '@/components/screens/home/Stats'
import RecentActivity from '@/components/screens/home/RecentActivity'
import QuickActions from '@/components/screens/home/QuickActions'

export default function HomeScreen() {
  return (
    <Container>
      <Header />
      <ScrollView 
        className='flex-1'
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <StatsGrid />
        <RecentActivity />
        <QuickActions />
      </ScrollView>
    </Container>
  )
}