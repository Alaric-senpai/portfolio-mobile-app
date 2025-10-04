import { View } from 'react-native'
import React from 'react'
import BaseView from '@/components/common/BaseView'
import SectionHeader from '@/components/common/SectionHeader'
import { 
  CheckCircle, 
  XCircle,
  Clock,
  Ban,
  Trash2,
  GitCommit, 
  Code, 
  Rocket, 
  type LucideIcon 
} from 'lucide-react-native'
import ActivityItem from '@/components/common/ActivityItem'

export type ActivityType = 'success' | 'failed' | 'pending' | 'cancelled' | 'dropped' | 'commit' | 'development' | 'launch' | 'break';

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'success',
    title: 'Portfolio Website Completed',
    description: 'Successfully deployed the new portfolio with React Native',
    timestamp: '2 hours ago',
    icon: CheckCircle,
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100 dark:bg-green-900/20'
  },
  {
    id: '2',
    type: 'failed',
    title: 'Build Pipeline Failed',
    description: 'CI/CD pipeline encountered errors during deployment',
    timestamp: '3 hours ago',
    icon: XCircle,
    iconColor: 'text-red-600',
    iconBg: 'bg-red-100 dark:bg-red-900/20'
  },
  {
    id: '3',
    type: 'pending',
    title: 'Code Review in Progress',
    description: 'Waiting for team approval on pull request #42',
    timestamp: '5 hours ago',
    icon: Clock,
    iconColor: 'text-yellow-600',
    iconBg: 'bg-yellow-100 dark:bg-yellow-900/20'
  },
  {
    id: '4',
    type: 'cancelled',
    title: 'Feature Development Cancelled',
    description: 'Chat feature development was cancelled due to scope changes',
    timestamp: '1 day ago',
    icon: Ban,
    iconColor: 'text-gray-600',
    iconBg: 'bg-gray-100 dark:bg-gray-900/20'
  },
  {
    id: '5',
    type: 'dropped',
    title: 'Legacy API Support Dropped',
    description: 'Removed support for deprecated v1 API endpoints',
    timestamp: '2 days ago',
    icon: Trash2,
    iconColor: 'text-slate-600',
    iconBg: 'bg-slate-100 dark:bg-slate-900/20'
  },
  {
    id: '6',
    type: 'commit',
    title: 'Code Push to Production',
    description: 'Updated mobile app with new features and bug fixes',
    timestamp: '3 days ago',
    icon: GitCommit,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/20'
  },
  {
    id: '7',
    type: 'development',
    title: 'New Component Library',
    description: 'Built reusable UI components for faster development',
    timestamp: '4 days ago',
    icon: Code,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-100 dark:bg-purple-900/20'
  },
  {
    id: '8',
    type: 'launch',
    title: 'App Store Release',
    description: 'Published version 2.0 to Apple App Store',
    timestamp: '1 week ago',
    icon: Rocket,
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-100 dark:bg-orange-900/20'
  }
];


export default function RecentActivity() {
  return (
    <BaseView>
      <SectionHeader 
        title='Recent Activity' 
        subtitle='Latest updates and achievements' 
        hasShowMore={true} 
        showMoreLink='/recent-activity' 
      />
      <View>
        {activities.slice(0, 5).map((activity) => (
          <ActivityItem key={activity.id} activity={activity} />
        ))}
      </View>
    </BaseView>
  )
}


