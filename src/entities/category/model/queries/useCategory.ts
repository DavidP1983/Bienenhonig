'use client';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/category.service';
import { categoryKeys } from './queryKeys';

export const useCategories = (enabled = true) => {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: ({ signal }) => categoryService.getCategories(signal),
    enabled,
  });
};
