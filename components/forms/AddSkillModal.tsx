import React from 'react';
import { View, Modal, Pressable } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react-native';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icon } from '@/components/ui/icon';
import { skillSchema, type SkillFormData } from '@/lib/schemas';

interface AddSkillModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: SkillFormData) => void;
  categories: Array<{ id: string; name: string; }>;
}

export default function AddSkillModal({ visible, onClose, onSubmit, categories }: AddSkillModalProps) {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
    defaultValues: {
      skillName: '',
      categoryId: '',
      mastery: 50,
    },
  });

  const masteryValue = watch('mastery');

  const handleFormSubmit = async (data: SkillFormData) => {
    try {
      await onSubmit(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Error submitting skill:', error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const getMasteryLabel = (value: number) => {
    if (value >= 90) return 'Expert';
    if (value >= 70) return 'Advanced';
    if (value >= 50) return 'Intermediate';
    if (value >= 30) return 'Beginner';
    return 'Novice';
  };

  const getMasteryColor = (value: number) => {
    if (value >= 90) return 'text-green-600';
    if (value >= 70) return 'text-blue-600';
    if (value >= 50) return 'text-yellow-600';
    if (value >= 30) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View className="flex-1 bg-black/50 justify-center items-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="flex-row items-center justify-between pb-4">
            <Text variant="h3" className="text-foreground">
              Add Skill
            </Text>
            <Pressable onPress={handleClose} className="p-2">
              <Icon as={X} className="h-5 w-5 text-muted-foreground" />
            </Pressable>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Skill Name Field */}
            <View className="space-y-2">
              <Label>Skill Name</Label>
              <Controller
                control={control}
                name="skillName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    placeholder="e.g. React Native"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    className={errors.skillName ? 'border-destructive' : ''}
                  />
                )}
              />
              {errors.skillName && (
                <Text className="text-destructive text-sm">
                  {errors.skillName.message}
                </Text>
              )}
            </View>

            {/* Category Selection */}
            <View className="space-y-2">
              <Label>Category</Label>
              <Controller
                control={control}
                name="categoryId"
                render={({ field: { onChange, value } }) => (
                  <View className="space-y-2">
                    {categories.map((category) => (
                      <Pressable
                        key={category.id}
                        onPress={() => onChange(category.id)}
                        className={`p-3 rounded-lg border ${
                          value === category.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-card'
                        }`}
                      >
                        <Text
                          className={
                            value === category.id
                              ? 'text-primary font-medium'
                              : 'text-foreground'
                          }
                        >
                          {category.name}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              />
              {errors.categoryId && (
                <Text className="text-destructive text-sm">
                  {errors.categoryId.message}
                </Text>
              )}
            </View>

            {/* Mastery Level */}
            <View className="space-y-2">
              <View className="flex-row items-center justify-between">
                <Label>Mastery Level</Label>
                <View className="flex-row items-center space-x-2">
                  <Text className={`font-bold ${getMasteryColor(masteryValue)}`}>
                    {masteryValue}%
                  </Text>
                  <Text className={`text-sm ${getMasteryColor(masteryValue)}`}>
                    ({getMasteryLabel(masteryValue)})
                  </Text>
                </View>
              </View>
              
              <Controller
                control={control}
                name="mastery"
                render={({ field: { onChange, value } }) => (
                  <View className="space-y-3">
                    <Input
                      placeholder="1-100"
                      keyboardType="numeric"
                      onChangeText={(text) => {
                        const num = parseInt(text) || 0;
                        onChange(Math.min(Math.max(num, 1), 100));
                      }}
                      value={value.toString()}
                      className={errors.mastery ? 'border-destructive' : ''}
                    />
                    
                    {/* Visual Progress Bar */}
                    <View className="bg-muted rounded-full h-2">
                      <View
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${value}%` }}
                      />
                    </View>
                  </View>
                )}
              />
              {errors.mastery && (
                <Text className="text-destructive text-sm">
                  {errors.mastery.message}
                </Text>
              )}
            </View>

            {/* Action Buttons */}
            <View className="flex-row space-x-3 pt-4">
              <Button
                variant="outline"
                className="flex-1"
                onPress={handleClose}
              >
                <Text>Cancel</Text>
              </Button>
              <Button
                className="flex-1"
                onPress={handleSubmit(handleFormSubmit)}
                disabled={isSubmitting}
              >
                <Text>{isSubmitting ? 'Adding...' : 'Add Skill'}</Text>
              </Button>
            </View>
          </CardContent>
        </Card>
      </View>
    </Modal>
  );
}