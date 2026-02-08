import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Image as ImageIcon, Edit2, Trash2, ExternalLink, Activity } from 'lucide-react';
import BannerForm from './BannerForm';

const BannerPage = () => {
    const [showForm, setShowForm] = useState(false);
    const [editingBanner, setEditingBanner] = useState(null);

    const mockBanners = [
        { id: 1, title: 'Summer Collection', sequence: 1, status: 1, image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=400&auto=format' },
        { id: 2, title: 'New Arrivals', sequence: 2, status: 1, image: 'https://images.unsplash.com/photo-1578632738980-23055308ef4e?q=80&w=400&auto=format' },
        { id: 3, title: 'Discount Sale', sequence: 3, status: 0, image: 'https://images.unsplash.com/photo-1588497859490-85d1c17db96d?q=80&w=400&auto=format' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Banner Management</h1>
                    <p className="text-gray-500">Control the visuals of your store's homepage carousel.</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-all"
                >
                    <Plus size={20} />
                    Add Banner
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
                        <BannerForm
                            initialValues={editingBanner}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingBanner(null);
                            }}
                        />
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockBanners.map((banner) => (
                            <motion.div
                                key={banner.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group"
                            >
                                <div className="aspect-[21/9] relative overflow-hidden bg-gray-100">
                                    <img src={banner.image} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-700 shadow-sm">
                                        Seq: {banner.sequence}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-bold text-gray-900">{banner.title}</h3>
                                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase ${banner.status ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {banner.status ? 'Active' : 'Draft'}
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setEditingBanner(banner);
                                                setShowForm(true);
                                            }}
                                            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-bold hover:bg-primary-50 hover:text-primary-600 transition-all"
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

export default BannerPage;
