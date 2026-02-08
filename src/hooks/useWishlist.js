// Verified imports for wishlist hooks
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { wishlistService } from '../services/wishlistService';
import { toast } from 'react-hot-toast';
import { authService } from '../services/authService';

// Get wishlist
export const useWishlist = () => {
    return useQuery({
        queryKey: ['wishlist'],
        queryFn: () => wishlistService.getWishlist(),
        enabled: authService.isAuthenticated(),
        staleTime: 2 * 60 * 1000,
    });
};

// Add to wishlist mutation
export const useAddToWishlist = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (productId) => wishlistService.addToWishlist(productId),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['wishlist'] });
            const isAdded = data.message?.toLowerCase().includes('added');
            toast.success(isAdded ? 'Added to wishlist' : 'Removed from wishlist', {
                icon: isAdded ? '❤️' : '💔'
            });
        },
        onError: (error) => {
            toast.error('Wishlist action failed');
        }
    });
};

// Remove from wishlist mutation
export const useRemoveFromWishlist = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (itemId) => wishlistService.removeFromWishlist(itemId),
        onMutate: async (itemId) => {
            await queryClient.cancelQueries({ queryKey: ['wishlist'] });
            const previousWishlist = queryClient.getQueryData(['wishlist']);

            queryClient.setQueryData(['wishlist'], (old) => {
                if (!old?.data) return old;
                return {
                    ...old,
                    data: old.data.filter((item) => item._id !== itemId),
                };
            });

            return { previousWishlist };
        },
        onError: (err, variables, context) => {
            if (context?.previousWishlist) {
                queryClient.setQueryData(['wishlist'], context.previousWishlist);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['wishlist'] });
        },
    });
};

// Toggle wishlist
export const useToggleWishlist = () => {
    const addToWishlist = useAddToWishlist();
    const removeFromWishlist = useRemoveFromWishlist();
    const { data: wishlist } = useWishlist();

    const toggleWishlist = (productId) => {
        const isInWishlist = wishlist?.data?.some(
            (item) => item.productId === productId
        );

        if (isInWishlist) {
            const item = wishlist.data.find((item) => item.productId === productId);
            removeFromWishlist.mutate(item._id);
        } else {
            addToWishlist.mutate(productId);
        }
    };

    return {
        toggleWishlist,
        isLoading: addToWishlist.isPending || removeFromWishlist.isPending,
    };
};
