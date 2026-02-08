import api from '../config/api';

export const wishlistService = {
    // Get user's wishlist
    getWishlist: async () => {
        const response = await api.get('/wishlist');
        return response.data;
    },

    // Add item to wishlist
    addToWishlist: async (productId) => {
        const response = await api.post('/wishlist', { productId });
        return response.data;
    },

    // Remove item from wishlist
    removeFromWishlist: async (itemId) => {
        const response = await api.delete(`/wishlist/${itemId}`);
        return response.data;
    },

    // Check if product is in wishlist
    isInWishlist: async (productId) => {
        const response = await api.get(`/wishlist/check/${productId}`);
        return response.data;
    },
};
