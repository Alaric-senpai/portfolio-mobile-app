import { z } from 'zod';

// Category form schema
export const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required').min(2, 'Category name must be at least 2 characters'),
  description: z.string().min(1, 'Description is required').min(10, 'Description must be at least 10 characters'),
});

// Skill form schema
export const skillSchema = z.object({
  skillName: z.string().min(1, 'Skill name is required').min(2, 'Skill name must be at least 2 characters'),
  categoryId: z.string().min(1, 'Category is required'),
  mastery: z.number().min(1, 'Mastery must be at least 1').max(100, 'Mastery cannot exceed 100'),
});

// TypeScript types from schemas
export type CategoryFormData = z.infer<typeof categorySchema>;
export type SkillFormData = z.infer<typeof skillSchema>;