import api from '../config/api';

export const productService = {
    // Get all products
    getProducts: async (params = {}) => {
        const response = await api.get('/product', { params });
        return response.data;
    },

    // Get single product by ID
    getProductById: async (id) => {
        const response = await api.get(`/product/${id}`);
        return response.data;
    },

    // Get products by category
    getProductsByCategory: async (categoryId, params = {}) => {
        const response = await api.get(`/product/category/${categoryId}`, { params });
        return response.data;
    },

    // Search products
    searchProducts: async (query) => {
        const response = await api.get('/product/search', { params: { q: query } });
        return response.data;
    },

    // Get featured products
    getFeaturedProducts: async () => {
        const response = await api.get('/product/featured');
        return response.data;
    },

    // Get top rated products
    getTopRatedProducts: async () => {
        const response = await api.get('/product/top-rated');
        return response.data;
    },

    // Get deals/discounted products
    getDeals: async () => {
        const response = await api.get('/product/deals');
        return response.data;
    },
};
