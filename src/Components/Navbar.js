import React, { useState } from 'react';
import { BsSearch } from 'react-icons/bs';
import { BiSolidCategory, BiSolidUser, BiMenu, BiX } from 'react-icons/bi';
import { Link, useNavigate } from 'react-router-dom';
import { PiShoppingCartSimpleFill } from 'react-icons/pi';
import { AiOutlineHeart } from 'react-icons/ai';
import { useFrontendCategories } from '../hooks/useCategories';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { useAuth } from '../hooks/useAuth';

function Navbar() {
    const [searchText, setSearchText] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);

    const navigate = useNavigate();
    const { data: categoriesData } = useFrontendCategories();
    const { data: cartData } = useCart();
    const { data: wishlistData } = useWishlist();
    const { isAuthenticated, user } = useAuth();

    const categories = categoriesData?.data || [];
    const cartCount = cartData?.data?.items?.length || 0;
    const wishlistCount = wishlistData?.data?.length || 0;

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchText.trim()) {
            navigate(`/sc?search=${searchText}`);
            setSearchText('');
        }
    };

    const handleCategoryClick = (categorySlug) => {
        navigate(`/sc?category=${categorySlug}`);
        setCategoryDropdownOpen(false);
        setMobileMenuOpen(false);
    };

    return (
        <>
            {/* Main Navbar */}
            <nav className="sticky top-0 z-50 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 shadow-2xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* Logo */}
                        <Link to="/" className="flex-shrink-0">
                            <div className="text-2xl font-display font-bold text-white hover:text-accent-300 transition-colors duration-300">
                                Comic<span className="text-accent-400">Store</span>
                            </div>
                        </Link>

                        {/* Search Bar - Desktop */}
                        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
                            <div className="relative w-full">
                                <input
                                    type="search"
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    placeholder="Search for comics, characters..."
                                    className="w-full px-4 py-2 pr-10 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:bg-white transition-all duration-300"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-600 hover:text-primary-700 transition-colors"
                                >
                                    <BsSearch className="w-5 h-5" />
                                </button>
                            </div>
                        </form>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-6">

                            {/* Categories Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                                    className="flex items-center space-x-2 text-white hover:text-accent-300 transition-colors duration-300 font-medium"
                                >
                                    <BiSolidCategory className="w-5 h-5" />
                                    <span>Categories</span>
                                </button>

                                {categoryDropdownOpen && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-10"
                                            onClick={() => setCategoryDropdownOpen(false)}
                                        />
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl py-2 z-20 animate-slide-down">
                                            {categories.map((category) => (
                                                <button
                                                    key={category._id}
                                                    onClick={() => handleCategoryClick(category.slug)}
                                                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                                                >
                                                    {category.name}
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Wishlist */}
                            <Link
                                to="/wishlist"
                                className="relative flex items-center space-x-1 text-white hover:text-accent-300 transition-colors duration-300"
                            >
                                <AiOutlineHeart className="w-6 h-6" />
                                {wishlistCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                        {wishlistCount}
                                    </span>
                                )}
                            </Link>

                            {/* Cart */}
                            <Link
                                to="/cart"
                                className="relative flex items-center space-x-1 text-white hover:text-accent-300 transition-colors duration-300"
                            >
                                <PiShoppingCartSimpleFill className="w-6 h-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                            {/* User Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                                    className="flex items-center space-x-2 text-white hover:text-accent-300 transition-colors duration-300 font-medium"
                                >
                                    <BiSolidUser className="w-5 h-5" />
                                    <span>{isAuthenticated ? user?.name?.split(' ')[0] : 'Account'}</span>
                                </button>

                                {userDropdownOpen && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-10"
                                            onClick={() => setUserDropdownOpen(false)}
                                        />
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 z-20 animate-slide-down">
                                            {isAuthenticated ? (
                                                <>
                                                    <Link
                                                        to="/profile"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                                                        onClick={() => setUserDropdownOpen(false)}
                                                    >
                                                        My Profile
                                                    </Link>
                                                    <Link
                                                        to="/orders"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                                                        onClick={() => setUserDropdownOpen(false)}
                                                    >
                                                        My Orders
                                                    </Link>
                                                    <Link
                                                        to="/wishlist"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                                                        onClick={() => setUserDropdownOpen(false)}
                                                    >
                                                        Wishlist
                                                    </Link>
                                                    <hr className="my-2" />
                                                    <button
                                                        onClick={() => {
                                                            // Handle logout
                                                            setUserDropdownOpen(false);
                                                        }}
                                                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-200"
                                                    >
                                                        Logout
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <Link
                                                        to="/login"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                                                        onClick={() => setUserDropdownOpen(false)}
                                                    >
                                                        Login
                                                    </Link>
                                                    <Link
                                                        to="/signin"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                                                        onClick={() => setUserDropdownOpen(false)}
                                                    >
                                                        Sign Up
                                                    </Link>
                                                </>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-white hover:text-accent-300 transition-colors duration-300"
                        >
                            {mobileMenuOpen ? (
                                <BiX className="w-7 h-7" />
                            ) : (
                                <BiMenu className="w-7 h-7" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Search Bar */}
                <form onSubmit={handleSearch} className="md:hidden px-4 pb-3">
                    <div className="relative">
                        <input
                            type="search"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            placeholder="Search comics..."
                            className="w-full px-4 py-2 pr-10 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:bg-white transition-all duration-300"
                        />
                        <button
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-600 hover:text-primary-700 transition-colors"
                        >
                            <BsSearch className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
                    <div
                        className="absolute right-0 top-16 bottom-0 w-64 bg-white shadow-2xl overflow-y-auto animate-slide-down"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-4 space-y-4">

                            {/* User Section */}
                            <div className="pb-4 border-b border-gray-200">
                                <div className="flex items-center space-x-3 mb-3">
                                    <BiSolidUser className="w-8 h-8 text-primary-600" />
                                    <span className="font-semibold text-gray-900">
                                        {isAuthenticated ? user?.name : 'Guest'}
                                    </span>
                                </div>
                                {!isAuthenticated && (
                                    <div className="flex space-x-2">
                                        <Link
                                            to="/login"
                                            className="flex-1 text-center px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-300"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            to="/signin"
                                            className="flex-1 text-center px-3 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors duration-300"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Quick Links */}
                            <div className="space-y-2">
                                <Link
                                    to="/cart"
                                    className="flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span className="flex items-center space-x-3">
                                        <PiShoppingCartSimpleFill className="w-5 h-5" />
                                        <span>Cart</span>
                                    </span>
                                    {cartCount > 0 && (
                                        <span className="bg-accent-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>

                                <Link
                                    to="/wishlist"
                                    className="flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span className="flex items-center space-x-3">
                                        <AiOutlineHeart className="w-5 h-5" />
                                        <span>Wishlist</span>
                                    </span>
                                    {wishlistCount > 0 && (
                                        <span className="bg-accent-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {wishlistCount}
                                        </span>
                                    )}
                                </Link>
                            </div>

                            {/* Categories */}
                            <div className="pt-4 border-t border-gray-200">
                                <h3 className="px-3 text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                    Categories
                                </h3>
                                <div className="space-y-1">
                                    {categories.map((category) => (
                                        <button
                                            key={category._id}
                                            onClick={() => handleCategoryClick(category.slug)}
                                            className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                                        >
                                            {category.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Additional Links */}
                            {isAuthenticated && (
                                <div className="pt-4 border-t border-gray-200 space-y-2">
                                    <Link
                                        to="/profile"
                                        className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        My Profile
                                    </Link>
                                    <Link
                                        to="/orders"
                                        className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        My Orders
                                    </Link>
                                    <button
                                        onClick={() => {
                                            // Handle logout
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;