import { View, Pressable} from 'react-native'
import React from 'react'
import BaseView from './BaseView'
import { Text } from '../ui/text'
import { Icon } from '../ui/icon'
import { BellDotIcon } from 'lucide-react-native'
import { Logo } from '@/constants/images'
import { Image } from 'expo-image'

type Props = {
    subtitle?: string
}

export default function Header({ subtitle }: Props) {
  return (
   <BaseView className='flex-row items-center justify-between p-4 pb-2'>
        <View className='flex-row items-center gap-3'>
            <View>
                <Image 
                  source={Logo} 
                  style={{ width: 32, height: 32, borderRadius: 16 }} 
                  className='rounded-full overflow-hidden' 
                />
            </View>
            <View>
                <Text variant="small" className='text-foreground font-semibold'>
                  Hello Charles
                </Text>
                <Text variant="muted" className='text-xs'>
                  {subtitle || 'Manage your Portfolio'}
                </Text>
            </View>
        </View>
        <Pressable>
            <Icon as={BellDotIcon} className='text-primary h-6 w-6' />
        </Pressable>
   </BaseView>
  )
}