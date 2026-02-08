import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useAddToCart } from '../hooks/useCart';
import { useToggleWishlist, useWishlist } from '../hooks/useWishlist';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import BasicRating from '../Components/RatingStars';
import CartItemBtn from '../Components/CartItemBtn';
import { Button } from '../Components/common/Button';
import { Loader } from '../Components/common/Loader';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import { PiShoppingCartSimpleFill, PiLightningFill } from 'react-icons/pi';
import { useAuth } from '../hooks/useAuth';

function SpecificItem() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: productData, isLoading, isError } = useProduct(id);
    const { addToCart, isPending: isAddingToCart } = useAddToCart();
    const { toggleWishlist, isLoading: isTogglingWishlist } = useToggleWishlist();
    const { data: wishlistData } = useWishlist();
    const { isAuthenticated } = useAuth();

    const [amount, setAmount] = useState(1);
    const [activeImg, setActiveImg] = useState('');

    const product = productData?.data;
    const isLiked = wishlistData?.data?.some(item => item.productId === id);

    useEffect(() => {
        if (product?.image) {
            setActiveImg(product.image);
        }
    }, [product]);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart({ productId: id, quantity: amount });
    };

    const handleBuyNow = () => {
        handleAddToCart();
        navigate('/cart');
    };

    const handleWishlist = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        toggleWishlist(id);
    };

    if (isLoading) return <Loader />;
    if (isError || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
                    <Button className="mt-4" onClick={() => navigate('/')}>Back to Home</Button>
                </div>
            </div>
        );
    }

    const {
        name,
        description,
        category,
        selling_price,
        stock,
        rating,
        discount,
        image,
        images = []
    } = product;

    const originalPrice = discount ? Math.round(selling_price / (1 - discount / 100)) : null;

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16">

                    {/* Product Gallery */}
                    <div className="space-y-4">
                        <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50 border border-gray-100 shadow-inner group">
                            <img
                                src={activeImg || image}
                                alt={name}
                                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                            />
                            <button
                                onClick={handleWishlist}
                                className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95 ${isLiked ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-500'
                                    }`}
                                disabled={isTogglingWishlist}
                            >
                                {isLiked ? (
                                    <AiFillHeart className="w-6 h-6 animate-scale-in" />
                                ) : (
                                    <AiOutlineHeart className="w-6 h-6" />
                                )}
                            </button>
                        </div>

                        {(images.length > 0 || image) && (
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                {[image, ...images].filter(Boolean).map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImg(img)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeImg === img ? 'border-primary-600 ring-2 ring-primary-100' : 'border-gray-200 hover:border-primary-400'
                                            }`}
                                    >
                                        <img src={img} alt={`${name} thumbnail ${idx}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="mt-8 lg:mt-0">
                        <div className="mb-6">
                            <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-600 bg-primary-50 rounded-full mb-2">
                                {category?.name || 'Comics'}
                            </span>
                            <h1 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight sm:text-4xl mb-4">
                                {name}
                            </h1>
                            <div className="flex items-center space-x-4">
                                <BasicRating star={Math.round(rating || 4)} size="md" />
                                <span className="text-sm text-gray-500 font-medium">
                                    {rating || '4.5'} Rating based on 100+ reviews
                                </span>
                            </div>
                        </div>

                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            {description}
                        </p>

                        <div className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="flex items-baseline space-x-3 mb-2">
                                <span className="text-4xl font-bold text-primary-700">
                                    ${selling_price}
                                </span>
                                {originalPrice && (
                                    <>
                                        <span className="text-xl text-gray-400 line-through">
                                            ${originalPrice}
                                        </span>
                                        <span className="text-sm font-bold text-accent-600">
                                            ({discount}% OFF)
                                        </span>
                                    </>
                                )}
                            </div>
                            <p className="text-xs text-gray-500 font-medium">
                                Inclusive of all taxes. Free shipping on orders over $99.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">
                                    Select Quantity
                                </h3>
                                <div className="flex items-center space-x-4">
                                    <CartItemBtn
                                        amount={amount}
                                        setDecrease={() => setAmount(Math.max(1, amount - 1))}
                                        setIncrease={() => setAmount(Math.min(stock || 99, amount + 1))}
                                    />
                                    <span className={`text-sm font-medium ${stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                        {stock > 0 ? `${stock} units in stock` : 'Out of stock'}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button
                                    onClick={handleAddToCart}
                                    className="flex-1 flex items-center justify-center space-x-2 py-4 h-auto text-base"
                                    variant="outline"
                                    loading={isAddingToCart}
                                    disabled={stock <= 0}
                                >
                                    <PiShoppingCartSimpleFill className="w-5 h-5" />
                                    <span>ADD TO CART</span>
                                </Button>
                                <Button
                                    onClick={handleBuyNow}
                                    className="flex-1 flex items-center justify-center space-x-2 py-4 h-auto text-base"
                                    disabled={stock <= 0}
                                >
                                    <PiLightningFill className="w-5 h-5" />
                                    <span>BUY NOW</span>
                                </Button>
                            </div>
                        </div>

                        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-gray-100 pt-8">
                            <div className="flex items-center space-x-3">
                                <div className="bg-primary-50 p-2 rounded-lg">
                                    <span className="text-primary-600 text-lg">🛡️</span>
                                </div>
                                <span className="text-sm font-medium text-gray-600">100% Authentic Originals</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="bg-primary-50 p-2 rounded-lg">
                                    <span className="text-primary-600 text-lg">🚚</span>
                                </div>
                                <span className="text-sm font-medium text-gray-600">Express Global Shipping</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default SpecificItem;