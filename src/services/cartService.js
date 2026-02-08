import api from '../config/api';

export const cartService = {
    // Get user's cart
    getCart: async () => {
        const response = await api.get('/cart');
        return response.data;
    },

    // Add item to cart
    addToCart: async (productId, variantId, quantity = 1) => {
        const response = await api.post('/cart', {
            productId,
            variantId,
            quantity,
        });
        return response.data;
    },

    // Update cart item quantity
    updateCartItem: async (itemId, quantity) => {
        const response = await api.patch(`/cart/${itemId}`, { quantity });
        return response.data;
    },

    // Remove item from cart
    removeFromCart: async (itemId) => {
        const response = await api.delete(`/cart/${itemId}`);
        return response.data;
    },

    // Clear entire cart
    clearCart: async () => {
        const response = await api.delete('/cart');
        return response.data;
    },
};
