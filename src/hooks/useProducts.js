import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/productService';

// Get all products
export const useProducts = (params = {}) => {
    return useQuery({
        queryKey: ['products', params],
        queryFn: () => productService.getProducts(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

// Get single product by ID
export const useProduct = (id) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => productService.getProductById(id),
        enabled: !!id,
        staleTime: 10 * 60 * 1000, // 10 minutes
    });
};

// Get products by category
export const useProductsByCategory = (categoryId, params = {}) => {
    return useQuery({
        queryKey: ['products', 'category', categoryId, params],
        queryFn: () => productService.getProductsByCategory(categoryId, params),
        enabled: !!categoryId,
        staleTime: 5 * 60 * 1000,
    });
};

// Search products
export const useSearchProducts = (query) => {
    return useQuery({
        queryKey: ['products', 'search', query],
        queryFn: () => productService.searchProducts(query),
        enabled: query.length > 2, // Only search if query is at least 3 characters
        staleTime: 2 * 60 * 1000, // 2 minutes
    });
};

// Get featured products
export const useFeaturedProducts = () => {
    return useQuery({
        queryKey: ['products', 'featured'],
        queryFn: () => productService.getFeaturedProducts(),
        staleTime: 10 * 60 * 1000,
    });
};

// Get top rated products
export const useTopRatedProducts = () => {
    return useQuery({
        queryKey: ['products', 'top-rated'],
        queryFn: () => productService.getTopRatedProducts(),
        staleTime: 10 * 60 * 1000,
    });
};

// Get deals
export const useDeals = () => {
    return useQuery({
        queryKey: ['products', 'deals'],
        queryFn: () => productService.getDeals(),
        staleTime: 5 * 60 * 1000,
    });
};
