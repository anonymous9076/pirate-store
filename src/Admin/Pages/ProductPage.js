import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, Edit2, Trash2, Package, Eye, MoreHorizontal } from 'lucide-react';
import ProductForm from './ProductForm';
import { useAuth } from '../../hooks/useAuth';

const ProductPage = () => {
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const { user } = useAuth();

    const mockProducts = [
        {
            id: 1,
            product_name: 'The Amazing Spiderman #300',
            skucode: 'MAR-SPM-300',
            categoryId: { name: 'Marvel' },
            brand: { name: 'Marvel Comics' },
            status: 1,
            featuredproduct: 1,
            createdBy: 'admin_id'
        },
        {
            id: 2,
            product_name: 'Batman: The Killing Joke',
            skucode: 'DC-BAT-KJ',
            categoryId: { name: 'DC' },
            brand: { name: 'DC Universe' },
            status: 1,
            trendingproduct: 1,
            createdBy: 'dealer_id'
        },
        {
            id: 3,
            product_name: 'One Piece Vol. 100',
            skucode: 'MAN-OP-100',
            categoryId: { name: 'Manga' },
            brand: { name: 'Shonen Jump' },
            status: 0,
            newarrivedproduct: 1,
            createdBy: 'dealer_id'
        },
    ].filter(p => user?.role === 'admin' || p.createdBy === 'dealer_id');

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Product Catalog</h1>
                    <p className="text-gray-500">Manage your comic listings and inventory.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all bg-white shadow-sm">
                        <Filter size={18} />
                        Filters
                    </button>
                    <button
                        onClick={() => setShowForm(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-all"
                    >
                        <Plus size={20} />
                        Add Product
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {showForm ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                    >
                        <ProductForm
                            initialValues={editingProduct}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingProduct(null);
                            }}
                            onSubmit={(values) => {
                                console.log('Submitted Product:', values);
                                setShowForm(false);
                                setEditingProduct(null);
                            }}
                        />
                    </motion.div>
                ) : (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                    >
                        {/* Search Bar */}
                        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search products by name, SKU or brand..."
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all outline-none text-gray-900"
                                />
                            </div>
                        </div>

                        {/* Product Table */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50/50">
                                            <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Product</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">SKU</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Category / Brand</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Badges</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 text-sm">
                                        {mockProducts.map((p) => (
                                            <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 overflow-hidden shrink-0">
                                                            <Package size={24} />
                                                        </div>
                                                        <span className="font-bold text-gray-900 line-clamp-1">{p.product_name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="font-mono text-xs text-gray-500 font-bold">{p.skucode}</span>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-gray-900">{p.categoryId.name}</span>
                                                        <span className="text-xs text-gray-500">{p.brand.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-wrap gap-1">
                                                        {p.featuredproduct === 1 && <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-lg uppercase">Featured</span>}
                                                        {p.trendingproduct === 1 && <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg uppercase">Trending</span>}
                                                        {p.newarrivedproduct === 1 && <span className="px-2 py-0.5 bg-primary-50 text-primary-600 text-[10px] font-bold rounded-lg uppercase">New</span>}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                            ${p.status ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}
                          `}>
                                                        {p.status ? 'Active' : 'Draft'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                                                            <Eye size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setEditingProduct(p);
                                                                setShowForm(true);
                                                            }}
                                                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                                                        >
                                                            <Edit2 size={18} />
                                                        </button>
                                                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProductPage;
