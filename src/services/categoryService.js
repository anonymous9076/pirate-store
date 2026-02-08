import api from '../config/api';

export const categoryService = {
    // Get all categories
    getCategories: async (params = {}) => {
        const response = await api.get('/category', { params });
        return response.data;
    },

    // Get category tree (hierarchical structure)
    getCategoryTree: async () => {
        const response = await api.get('/category/tree');
        return response.data;
    },

    // Get frontend category list (active categories with subcategories)
    getFrontendCategories: async () => {
        const response = await api.get('/category/frontedcategorylist');
        return response.data;
    },

    // Get single category by ID
    getCategoryById: async (id) => {
        const response = await api.get(`/category/${id}`);
        return response.data;
    },

    // Get level 1 categories (main categories)
    getMainCategories: async () => {
        const response = await api.get('/category', { params: { level: 1, isActive: 1 } });
        return response.data;
    },

    // Get filter list by category
    getFiltersByCategory: async (categoryId) => {
        const response = await api.get(`/category/attributelist/${categoryId}`);
        return response.data;
    },
};
