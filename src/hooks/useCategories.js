import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/categoryService';

// Get all categories
export const useCategories = (params = {}) => {
    return useQuery({
        queryKey: ['categories', params],
        queryFn: () => categoryService.getCategories(params),
        staleTime: 15 * 60 * 1000, // 15 minutes - categories don't change often
    });
};

// Get category tree
export const useCategoryTree = () => {
    return useQuery({
        queryKey: ['categories', 'tree'],
        queryFn: () => categoryService.getCategoryTree(),
        staleTime: 15 * 60 * 1000,
    });
};

// Get frontend categories
export const useFrontendCategories = () => {
    return useQuery({
        queryKey: ['categories', 'frontend'],
        queryFn: () => categoryService.getFrontendCategories(),
        staleTime: 15 * 60 * 1000,
    });
};

// Get single category
export const useCategory = (id) => {
    return useQuery({
        queryKey: ['category', id],
        queryFn: () => categoryService.getCategoryById(id),
        enabled: !!id,
        staleTime: 15 * 60 * 1000,
    });
};

// Get main categories (level 1)
export const useMainCategories = () => {
    return useQuery({
        queryKey: ['categories', 'main'],
        queryFn: () => categoryService.getMainCategories(),
        staleTime: 15 * 60 * 1000,
    });
};

// Get filters by category
export const useFiltersByCategory = (categoryId) => {
    return useQuery({
        queryKey: ['filters', 'category', categoryId],
        queryFn: () => categoryService.getFiltersByCategory(categoryId),
        enabled: !!categoryId,
        staleTime: 10 * 60 * 1000,
    });
};
