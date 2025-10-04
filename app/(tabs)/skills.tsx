import React from 'react'
import { View, Pressable, ScrollView } from 'react-native'
import Container from '@/components/common/Container'
import Header from '@/components/common/Header'
import { Text } from '@/components/ui/text'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Icon } from '@/components/ui/icon'
import { Button } from '@/components/ui/button'
import AddCategoryModal from '@/components/forms/AddCategoryModal'
import AddSkillModal from '@/components/forms/AddSkillModal'
import { type CategoryFormData, type SkillFormData } from '@/lib/schemas'
import { 
  Plus, 
  TrendingUp, 
  Code, 
  Server, 
  Smartphone, 
  Palette, 
  Settings,
  Award,
  Target,
  Zap,
  type LucideIcon
} from 'lucide-react-native'

// Enhanced data structures
interface Skill {
  id: string;
  name: string;
  categoryId: string;
  mastery: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  color: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  skillCount: number;
}

// Mock data with enhanced structure
const mockCategories: Category[] = [
  { 
    id: '1', 
    name: 'Frontend Development', 
    description: 'User interface and experience',
    icon: Code,
    color: 'bg-blue-500',
    skillCount: 8
  },
  { 
    id: '2', 
    name: 'Backend Development', 
    description: 'Server-side development',
    icon: Server,
    color: 'bg-green-500',
    skillCount: 6
  },
  { 
    id: '3', 
    name: 'Mobile Development', 
    description: 'Native and cross-platform apps',
    icon: Smartphone,
    color: 'bg-purple-500',
    skillCount: 4
  },
  { 
    id: '4', 
    name: 'Design', 
    description: 'UI/UX and visual design',
    icon: Palette,
    color: 'bg-pink-500',
    skillCount: 5
  },
  { 
    id: '5', 
    name: 'DevOps', 
    description: 'Infrastructure and deployment',
    icon: Settings,
    color: 'bg-orange-500',
    skillCount: 3
  },
];

const mockSkills: Skill[] = [
  { id: '1', name: 'React Native', categoryId: '3', mastery: 95, level: 'Expert', color: 'text-green-600' },
  { id: '2', name: 'TypeScript', categoryId: '1', mastery: 90, level: 'Expert', color: 'text-green-600' },
  { id: '3', name: 'Node.js', categoryId: '2', mastery: 85, level: 'Advanced', color: 'text-blue-600' },
  { id: '4', name: 'Figma', categoryId: '4', mastery: 80, level: 'Advanced', color: 'text-blue-600' },
  { id: '5', name: 'Docker', categoryId: '5', mastery: 70, level: 'Intermediate', color: 'text-yellow-600' },
  { id: '6', name: 'React', categoryId: '1', mastery: 88, level: 'Advanced', color: 'text-blue-600' },
];

export default function SkillsScreen() {
    const [skillModalVisible, setSkillModalVisible] = React.useState(false);
    const [categoryModalVisible, setCategoryModalVisible] = React.useState(false);
    const [selectedCategory, setSelectedCategory] = React.useState<string>('all');

    // Calculate stats
    const totalSkills = mockSkills.length;
    const averageMastery = Math.round(mockSkills.reduce((acc, skill) => acc + skill.mastery, 0) / totalSkills);
    const expertSkills = mockSkills.filter(skill => skill.level === 'Expert').length;
    const categoriesCount = mockCategories.length;

    const handleAddCategory = async (data: CategoryFormData) => {
      console.log('Adding category:', data);
      // TODO: Implement category addition logic
    };

    const handleAddSkill = async (data: SkillFormData) => {
      console.log('Adding skill:', data);
      // TODO: Implement skill addition logic
    };

    const filteredSkills = selectedCategory === 'all' 
      ? mockSkills 
      : mockSkills.filter(skill => skill.categoryId === selectedCategory);

  return (
    <Container>
      <Header subtitle="Skill management & tracking" />
      
      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Stats Overview */}
        <View className="px-4 mb-6">
          <Text variant="h3" className="text-foreground mb-4">
            Skills Overview
          </Text>
          <View className="flex-row flex-wrap justify-between gap-3">
            <StatCard
              title="Total Skills"
              value={totalSkills}
              icon={Target}
              color="bg-blue-500"
            />
            <StatCard
              title="Avg Mastery"
              value={`${averageMastery}%`}
              icon={TrendingUp}
              color="bg-green-500"
            />
            <StatCard
              title="Expert Level"
              value={expertSkills}
              icon={Award}
              color="bg-purple-500"
            />
            <StatCard
              title="Categories"
              value={categoriesCount}
              icon={Zap}
              color="bg-orange-500"
            />
          </View>
        </View>

        {/* Categories Section */}
        <View className="px-4 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text variant="h4" className="text-foreground">
              Categories
            </Text>
            <Button
              variant="outline"
              size="sm"
              onPress={() => setCategoryModalVisible(true)}
            >
              <Icon as={Plus} className="h-4 w-4 mr-2" />
              <Text>Add</Text>
            </Button>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
            <View className="flex-row gap-4 pr-4">
              <CategoryChip
                title="All"
                count={totalSkills}
                icon={Target}
                color="bg-gray-500"
                isActive={selectedCategory === 'all'}
                onPress={() => setSelectedCategory('all')}
              />
              {mockCategories.map(category => (
                <CategoryChip
                  key={category.id}
                  title={category.name}
                  count={category.skillCount}
                  icon={category.icon}
                  color={category.color}
                  isActive={selectedCategory === category.id}
                  onPress={() => setSelectedCategory(category.id)}
                />
              ))}
            </View>
          </ScrollView>
          
          {/* Category Description */}
          {selectedCategory !== 'all' && (
            <Card className="bg-muted/30">
              <CardContent className="p-3">
                <Text variant="muted" className="text-sm">
                  {mockCategories.find(cat => cat.id === selectedCategory)?.description}
                </Text>
              </CardContent>
            </Card>
          )}
        </View>

        {/* Skills Section */}
        <View className="px-4 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text variant="h4" className="text-foreground">
              Skills {selectedCategory !== 'all' && `(${filteredSkills.length})`}
            </Text>
            <Button
              size="sm"
              onPress={() => setSkillModalVisible(true)}
            >
              <Icon as={Plus} className="h-4 w-4 mr-2" />
              <Text>Add Skill</Text>
            </Button>
          </View>
          
          <View className="space-y-3">
            {filteredSkills.length > 0 ? (
              filteredSkills.map(skill => (
                <SkillCard key={skill.id} skill={skill} />
              ))
            ) : (
              <Card>
                <CardContent className="p-8 items-center">
                  <Icon as={Target} className="h-12 w-12 text-muted-foreground mb-4" />
                  <Text variant="h4" className="text-muted-foreground text-center mb-2">
                    No skills found
                  </Text>
                  <Text variant="muted" className="text-center mb-4">
                    {selectedCategory === 'all' 
                      ? 'Start adding your skills to track your progress'
                      : 'No skills in this category yet'
                    }
                  </Text>
                  <Button
                    size="sm"
                    onPress={() => setSkillModalVisible(true)}
                  >
                    <Icon as={Plus} className="h-4 w-4 mr-2" />
                    <Text>Add Your First Skill</Text>
                  </Button>
                </CardContent>
              </Card>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Enhanced Modals with Forms */}
      <AddSkillModal
        visible={skillModalVisible}
        onClose={() => setSkillModalVisible(false)}
        onSubmit={handleAddSkill}
        categories={mockCategories.map(cat => ({ id: cat.id, name: cat.name }))}
      />

      <AddCategoryModal
        visible={categoryModalVisible}
        onClose={() => setCategoryModalVisible(false)}
        onSubmit={handleAddCategory}
      />
    </Container>
  )
}

// Component: StatCard
interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: string;
}

function StatCard({ title, value, icon: IconComponent, color }: StatCardProps) {
  return (
    <Card className="w-[48%]">
      <CardContent className="p-4">
        <View className="flex-row items-center justify-between mb-2">
          <View className={`p-2 rounded-lg ${color}/20`}>
            <Icon as={IconComponent} className={`h-5 w-5 ${color.replace('bg-', 'text-')}`} />
          </View>
        </View>
        <Text variant="muted" className="text-sm">
          {title}
        </Text>
        <Text variant="h3" className="text-foreground mt-1">
          {value}
        </Text>
      </CardContent>
    </Card>
  );
}

// Component: CategoryChip
interface CategoryChipProps {
  title: string;
  count: number;
  icon: LucideIcon;
  color: string;
  isActive: boolean;
  onPress: () => void;
}

function CategoryChip({ title, count, icon: IconComponent, color, isActive, onPress }: CategoryChipProps) {
  return (
    <Pressable onPress={onPress}>
      <Card className={`min-w-[120px] ${isActive ? 'border-primary' : ''}`}>
        <CardContent className="p-3">
          <View className="items-center">
            <View className={`p-2 rounded-full ${color}/20 mb-2`}>
              <Icon 
                as={IconComponent} 
                className={`h-4 w-4 ${isActive ? 'text-primary' : color.replace('bg-', 'text-')}`} 
              />
            </View>
            <Text 
              variant="small" 
              className={`text-center font-medium ${isActive ? 'text-primary' : 'text-foreground'}`}
            >
              {title}
            </Text>
            <Text variant="muted" className="text-xs text-center">
              {count} skills
            </Text>
          </View>
        </CardContent>
      </Card>
    </Pressable>
  );
}

// Component: SkillCard
interface SkillCardProps {
  skill: Skill;
}

function SkillCard({ skill }: SkillCardProps) {
  const getMasteryColor = (mastery: number) => {
    if (mastery >= 90) return 'bg-green-500';
    if (mastery >= 70) return 'bg-blue-500';
    if (mastery >= 50) return 'bg-yellow-500';
    if (mastery >= 30) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'Advanced': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-300';
    }
  };

  return (
    <Card>
      <CardContent className="p-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-center justify-between mb-2">
              <Text variant="small" className="text-foreground font-semibold">
                {skill.name}
              </Text>
              <View className={`px-2 py-1 rounded-full ${getLevelBadgeColor(skill.level)}`}>
                <Text className="text-xs font-medium">
                  {skill.level}
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center space-x-3">
              <View className="flex-1">
                <View className="flex-row items-center justify-between mb-1">
                  <Text variant="muted" className="text-xs">
                    Mastery
                  </Text>
                  <Text variant="muted" className="text-xs font-medium">
                    {skill.mastery}%
                  </Text>
                </View>
                <View className="bg-muted rounded-full h-2">
                  <View
                    className={`${getMasteryColor(skill.mastery)} rounded-full h-2`}
                    style={{ width: `${skill.mastery}%` }}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
      </CardContent>
    </Card>
  );
}
