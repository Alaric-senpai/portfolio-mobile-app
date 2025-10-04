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
import { Textarea } from '@/components/ui/textarea';
import { Icon } from '@/components/ui/icon';
import { categorySchema, type CategoryFormData } from '@/lib/schemas';

interface AddCategoryModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: CategoryFormData) => void;
}

export default function AddCategoryModal({ visible, onClose, onSubmit }: AddCategoryModalProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  const handleFormSubmit = async (data: CategoryFormData) => {
    try {
      await onSubmit(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Error submitting category:', error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View className="flex-1 bg-black/50 justify-center items-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="flex-row items-center justify-between pb-4">
            <Text variant="h3" className="text-foreground">
              Add Category
            </Text>
            <Pressable onPress={handleClose} className="p-2">
              <Icon as={X} className="h-5 w-5 text-muted-foreground" />
            </Pressable>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Category Name Field */}
            <View className="space-y-2">
              <Label>Category Name</Label>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    placeholder="e.g. Frontend Development"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    className={errors.name ? 'border-destructive' : ''}
                  />
                )}
              />
              {errors.name && (
                <Text className="text-destructive text-sm">
                  {errors.name.message}
                </Text>
              )}
            </View>

            {/* Description Field */}
            <View className="space-y-2">
              <Label>Description</Label>
              <Controller
                control={control}
                name="description"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Textarea
                    placeholder="Describe this skill category..."
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    className={errors.description ? 'border-destructive' : ''}
                    style={{ minHeight: 80 }}
                  />
                )}
              />
              {errors.description && (
                <Text className="text-destructive text-sm">
                  {errors.description.message}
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
                <Text>{isSubmitting ? 'Adding...' : 'Add Category'}</Text>
              </Button>
            </View>
          </CardContent>
        </Card>
      </View>
    </Modal>
  );
}