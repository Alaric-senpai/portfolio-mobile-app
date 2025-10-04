import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Container from './Container'

export default function ScrolledBaseView({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <Container>
        <ScrollView
            className={`flex-1 ${className}`}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
        >   
            {children}
        </ScrollView>
    </Container>
  )
}