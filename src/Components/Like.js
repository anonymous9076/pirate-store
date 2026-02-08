import React from 'react';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import { useToggleWishlist, useWishlist } from '../hooks/useWishlist';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Like = ({ productId }) => {
    const { toggleWishlist, isLoading } = useToggleWishlist();
    const { data: wishlistData } = useWishlist();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const isLiked = wishlistData?.data?.some(item => item.productId === productId);

    const handleLike = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        toggleWishlist(productId);
    };

    return (
        <button
            className={`
        p-2 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95
        ${isLiked ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-600 hover:bg-white'}
        shadow-md backdrop-blur-sm
      `}
            type="button"
            title={isLiked ? "Remove from Wishlist" : "Add to Wishlist"}
            onClick={handleLike}
            disabled={isLoading}
        >
            {isLiked ? (
                <AiFillHeart className="w-5 h-5 animate-scale-in" />
            ) : (
                <AiOutlineHeart className="w-5 h-5" />
            )}
        </button>
    );
};

export default Like;