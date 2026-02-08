import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
    LayoutDashboard,
    Layers,
    ShoppingBag,
    ClipboardList,
    Users,
    Image as ImageIcon,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Package,
    Box,
    Tag
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
    const location = useLocation();
    const { user } = useAuth();
    const menuItems = [
        { title: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { title: 'Categories', icon: Layers, path: '/admin/categories' },
        { title: 'Brands', icon: Tag, path: '/admin/brands' },
        { title: 'Products', icon: Package, path: '/admin/products' },
        { title: 'Variants', icon: Box, path: '/admin/variants' },
        { title: 'Home Banners', icon: ImageIcon, path: '/admin/banners' },
        { title: 'Users & Staff', icon: Users, path: '/admin/users' },
        { title: 'Orders', icon: ShoppingBag, path: '/admin/orders' },
    ];

    return (
        <motion.div
            initial={false}
            animate={{ width: isCollapsed ? '80px' : '260px' }}
            className="h-screen bg-white border-r border-gray-100 flex flex-col sticky top-0 transition-all duration-300"
        >
            {/* Header */}
            <div className="p-6 flex items-center justify-between">
                {!isCollapsed && (
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent"
                    >
                        ComicAdmin
                    </motion.h1>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-4 space-y-2 mt-4">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
              ${isActive
                                ? 'bg-primary-50 text-primary-600 shadow-sm'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
            `}
                    >
                        <item.icon size={22} className="shrink-0" />
                        {!isCollapsed && (
                            <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="font-medium whitespace-nowrap"
                            >
                                {item.title}
                            </motion.span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-gray-50">
                <button className="w-full flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 group">
                    <LogOut size={22} className="shrink-0" />
                    {!isCollapsed && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="font-medium"
                        >
                            Logout
                        </motion.span>
                    )}
                </button>
            </div>
        </motion.div>
    );
};

export default Sidebar;
