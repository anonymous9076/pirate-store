// Verified imports for cart hooks
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '../services/cartService';
import { toast } from 'react-hot-toast';
import { authService } from '../services/authService';

// Get cart
export const useCart = () => {
    return useQuery({
        queryKey: ['cart'],
        queryFn: () => cartService.getCart(),
        enabled: authService.isAuthenticated(),
        staleTime: 1 * 60 * 1000,
        retry: 1,
    });
};

// Add to cart mutation
export const useAddToCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ productId, variantId, quantity }) =>
            cartService.addToCart(productId, variantId, quantity),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success('Item added to cart!');
        },
        onError: (error) => {
            console.error('Error adding to cart:', error);
            toast.error('Failed to add item to cart');
        },
    });
};

// Update cart item mutation
export const useUpdateCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ itemId, quantity }) =>
            cartService.updateCartItem(itemId, quantity),
        onMutate: async ({ itemId, quantity }) => {
            await queryClient.cancelQueries({ queryKey: ['cart'] });
            const previousCart = queryClient.getQueryData(['cart']);

            queryClient.setQueryData(['cart'], (old) => {
                if (!old?.data?.items) return old;
                return {
                    ...old,
                    data: {
                        ...old.data,
                        items: old.data.items.map((item) =>
                            item._id === itemId ? { ...item, quantity } : item
                        ),
                    },
                };
            });

            return { previousCart };
        },
        onError: (err, variables, context) => {
            if (context?.previousCart) {
                queryClient.setQueryData(['cart'], context.previousCart);
            }
            toast.error('Failed to update quantity');
        },
        onSuccess: () => {
            toast.success('Cart updated');
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] });
        },
    });
};

// Remove from cart mutation
export const useRemoveFromCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (itemId) => cartService.removeFromCart(itemId),
        onMutate: async (itemId) => {
            await queryClient.cancelQueries({ queryKey: ['cart'] });
            const previousCart = queryClient.getQueryData(['cart']);

            queryClient.setQueryData(['cart'], (old) => {
                if (!old?.data?.items) return old;
                return {
                    ...old,
                    data: {
                        ...old.data,
                        items: old.data.items.filter((item) => item._id !== itemId),
                    },
                };
            });

            return { previousCart };
        },
        onError: (err, variables, context) => {
            if (context?.previousCart) {
                queryClient.setQueryData(['cart'], context.previousCart);
            }
            toast.error('Failed to remove item');
        },
        onSuccess: () => {
            toast.success('Item removed from cart');
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] });
        },
    });
};

// Clear cart mutation
export const useClearCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => cartService.clearCart(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success('Cart cleared');
        },
        onError: () => {
            toast.error('Failed to clear cart');
        }
    });
};
