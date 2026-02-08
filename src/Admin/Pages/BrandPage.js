import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Tag, Edit2, Trash2, Globe, FileText, CheckCircle, XCircle } from 'lucide-react';
import BrandForm from './BrandForm';

const BrandPage = () => {
    const [showForm, setShowForm] = useState(false);
    const [editingBrand, setEditingBrand] = useState(null);

    const mockBrands = [
        { id: 1, name: 'Marvel Comics', slug: 'marvel', description: 'Legendary superhero storytelling.', status: 1, website: 'https://marvel.com' },
        { id: 2, name: 'DC Universe', slug: 'dc', description: 'Home of the World\'s Greatest Super Heroes.', status: 1, website: 'https://dc.com' },
        { id: 3, name: 'My Indie Comics', slug: 'indie', description: 'Independent creator-owned comics.', status: 0, website: '' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Brand Management</h1>
                    <p className="text-gray-500">Manage your comic imprints and brand identities.</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-all"
                >
                    <Plus size={20} />
                    Create Brand
                </button>
            </div>

            <AnimatePresence mode="wait">
                {showForm ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                    >
                        <BrandForm
                            initialValues={editingBrand}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingBrand(null);
                            }}
                        />
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockBrands.map((brand) => (
                            <motion.div
                                key={brand.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full -mr-16 -mt-16 group-hover:bg-primary-100 transition-colors duration-500" />

                                <div className="relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center text-primary-600 font-black text-xl">
                                            {brand.name.charAt(0)}
                                        </div>
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${brand.status ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {brand.status ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold text-gray-900 mb-1">{brand.name}</h3>
                                    <p className="text-xs text-gray-400 font-mono mb-4">slug: {brand.slug}</p>

                                    <p className="text-sm text-gray-600 line-clamp-2 mb-6 h-10">
                                        {brand.description || 'No description provided.'}
                                    </p>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="flex items-center gap-1.5 text-gray-400">
                                            <Globe size={14} />
                                            <span className="text-xs font-medium truncate max-w-[120px]">
                                                {brand.website || 'No website'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setEditingBrand(brand);
                                                setShowForm(true);
                                            }}
                                            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-bold hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100"
                                        >
                                            <Edit2 size={16} />
                                            Edit
                                        </button>
                                        <button className="flex items-center justify-center p-2.5 bg-gray-50 text-red-500 rounded-xl hover:bg-red-50 transition-all">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BrandPage;
