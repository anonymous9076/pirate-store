import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, Edit2, Trash2, IndianRupee, Database, Box } from 'lucide-react';
import VariantForm from './VariantForm';

const VariantPage = () => {
    const [showForm, setShowForm] = useState(false);
    const [editingVariant, setEditingVariant] = useState(null);

    const mockVariants = [
        { id: 1, Pages: '32 Pages', stock: 50, selling_price: 499, mrp_price: 599, skucode: 'MAR-SPM-300-ST', weight: 100, weight_type: 'gm', status: 1 },
        { id: 2, Pages: '64 Pages (Deluxe)', stock: 20, selling_price: 899, mrp_price: 999, skucode: 'MAR-SPM-300-DX', weight: 150, weight_type: 'gm', status: 1 },
        { id: 3, Pages: '24 Pages (Reprint)', stock: 0, selling_price: 299, mrp_price: 399, skucode: 'MAR-SPM-300-RP', weight: 100, weight_type: 'gm', status: 0 },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Product Variants</h1>
                    <p className="text-gray-500">Manage different versions and stock for specific items.</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-all"
                >
                    <Plus size={20} />
                    Add Variant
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
                        <VariantForm
                            initialValues={editingVariant}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingVariant(null);
                            }}
                            onSubmit={(values) => {
                                console.log('Submitted Variant:', values);
                                setShowForm(false);
                                setEditingVariant(null);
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
                        {/* List */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50/50">
                                            <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Pages / Version</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">SKU Code</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Price (Selling/MRP)</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Stock</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 text-sm">
                                        {mockVariants.map((v) => (
                                            <tr key={v.id} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0">
                                                            <Box size={18} />
                                                        </div>
                                                        <span className="font-bold text-gray-900">{v.Pages}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="font-mono text-xs text-gray-500 font-bold">{v.skucode}</span>
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-gray-900">₹{v.selling_price}</span>
                                                        <span className="text-[10px] text-gray-400 line-through">₹{v.mrp_price}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <div className="flex flex-col items-center">
                                                        <span className={`font-bold ${v.stock > 0 ? 'text-gray-900' : 'text-red-500'}`}>{v.stock}</span>
                                                        <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Units</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                            ${v.status ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}
                          `}>
                                                        {v.status ? 'Active' : 'Hidden'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => {
                                                                setEditingVariant(v);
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

export default VariantPage;
