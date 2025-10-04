// Example usage of the forms

import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import AddCategoryModal from '@/components/forms/AddCategoryModal';
import AddSkillModal from '@/components/forms/AddSkillModal';
import { type CategoryFormData, type SkillFormData } from '@/lib/schemas';

const mockCategories = [
  { id: '1', name: 'Frontend Development' },
  { id: '2', name: 'Backend Development' },
  { id: '3', name: 'Mobile Development' },
  { id: '4', name: 'DevOps' },
  { id: '5', name: 'Design' },
];

export default function FormsExample() {
  const [skillModalVisible, setSkillModalVisible] = React.useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = React.useState(false);

  const handleAddCategory = async (data: CategoryFormData) => {
    console.log('New Category:', data);
    // Here you would typically:
    // 1. Send data to your API
    // 2. Update your local state/context
    // 3. Show success message
    alert(`Category "${data.name}" added successfully!`);
  };

  const handleAddSkill = async (data: SkillFormData) => {
    console.log('New Skill:', data);
    // Here you would typically:
    // 1. Send data to your API
    // 2. Update your local state/context
    // 3. Show success message
    const categoryName = mockCategories.find(c => c.id === data.categoryId)?.name;
    alert(`Skill "${data.skillName}" added to ${categoryName} with ${data.mastery}% mastery!`);
  };

  return (
    <View className="flex-1 p-4 space-y-4">
      <Text variant="h2">Forms Demo</Text>
      
      <Button onPress={() => setCategoryModalVisible(true)}>
        <Text>Add Category</Text>
      </Button>
      
      <Button onPress={() => setSkillModalVisible(true)}>
        <Text>Add Skill</Text>
      </Button>

      <AddCategoryModal
        visible={categoryModalVisible}
        onClose={() => setCategoryModalVisible(false)}
        onSubmit={handleAddCategory}
      />

      <AddSkillModal
        visible={skillModalVisible}
        onClose={() => setSkillModalVisible(false)}
        onSubmit={handleAddSkill}
        categories={mockCategories}
      />
    </View>
  );
}