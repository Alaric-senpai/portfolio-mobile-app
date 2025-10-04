import { View, Pressable } from 'react-native'
import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Text } from '@/components/ui/text'
import { Icon } from '@/components/ui/icon'


import { Activity, ActivityType } from "../screens/home/RecentActivity";

// Helper function to get status styling
const getActivityStatus = (type: ActivityType) => {
  switch (type) {
    case 'success':
      return { 
        label: 'Completed', 
        bgColor: 'bg-green-100 dark:bg-green-900/20',
        textColor: 'text-green-700 dark:text-green-300',
        dotColor: 'bg-green-500'
      };
    case 'failed':
      return { 
        label: 'Failed', 
        bgColor: 'bg-red-100 dark:bg-red-900/20',
        textColor: 'text-red-700 dark:text-red-300',
        dotColor: 'bg-red-500'
      };
    case 'pending':
      return { 
        label: 'Pending', 
        bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
        textColor: 'text-yellow-700 dark:text-yellow-300',
        dotColor: 'bg-yellow-500'
      };
    case 'cancelled':
      return { 
        label: 'Cancelled', 
        bgColor: 'bg-gray-100 dark:bg-gray-900/20',
        textColor: 'text-gray-700 dark:text-gray-300',
        dotColor: 'bg-gray-500'
      };
    case 'dropped':
      return { 
        label: 'Dropped', 
        bgColor: 'bg-slate-100 dark:bg-slate-900/20',
        textColor: 'text-slate-700 dark:text-slate-300',
        dotColor: 'bg-slate-500'
      };
    default:
      return { 
        label: 'In Progress', 
        bgColor: 'bg-blue-100 dark:bg-blue-900/20',
        textColor: 'text-blue-700 dark:text-blue-300',
        dotColor: 'bg-blue-500'
      };
  }
};


export default function ActivityItem({ activity }: { activity: Activity }) {
  const status = getActivityStatus(activity.type);
  
  return (
    <Card className="mb-3">
      <CardContent className="p-4">
        <Pressable>
          <View className="flex-row items-start">
            {/* Icon Container */}
            <View className={`p-3 rounded-full mr-4 ${activity.iconBg}`}>
              <Icon 
                as={activity.icon} 
                className={`h-5 w-5 ${activity.iconColor}`}
              />
            </View>
            
            {/* Content */}
            <View className="flex-1">
              <View className="flex-row items-start justify-between mb-1">
                <Text variant="small" className="text-foreground font-semibold flex-1 pr-2">
                  {activity.title}
                </Text>
                <Text variant="muted" className="text-xs">
                  {activity.timestamp}
                </Text>
              </View>
              
              <Text variant="muted" className="text-sm leading-5 mb-3">
                {activity.description}
              </Text>
              
              {/* Status Badge */}
              <View className="flex-row items-center justify-between">
                <View className={`flex-row items-center px-2 py-1 rounded-full ${status.bgColor}`}>
                  <View className={`h-2 w-2 rounded-full mr-2 ${status.dotColor}`} />
                  <Text className={`text-xs font-medium ${status.textColor}`}>
                    {status.label}
                  </Text>
                </View>
                
                {/* Activity Type Indicator */}
                <Text variant="muted" className="text-xs capitalize">
                  {activity.type}
                </Text>
              </View>
            </View>
          </View>
        </Pressable>
      </CardContent>
    </Card>
  )
}