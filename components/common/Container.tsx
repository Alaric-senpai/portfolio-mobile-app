import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import TanstackQueryClient from '../clients'

export default function Container({children}: {children: React.ReactNode}) {
  return (
    <SafeAreaProvider>
      <TanstackQueryClient>
          <SafeAreaView className='flex-1 bg-background'>
              {children}
          </SafeAreaView>
      </TanstackQueryClient>

    </SafeAreaProvider>
  )
}