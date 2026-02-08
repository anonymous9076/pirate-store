import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input, TextArea, Select } from '../Components/FormFields';
import { motion } from 'framer-motion';
import { Save, X, Package, Layout, Tag, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';

const ProductSchema = Yup.object().shape({
    product_name: Yup.string().required('Product name is required'),
    product_url: Yup.string().required('Product URL is required'),
    skucode: Yup.string().required('SKU Code is required'),
    categoryId: Yup.string().required('Category is required'),
    brand: Yup.string().required('Brand is required'),
    sort_description: Yup.string().required('Short description is required'),
    description: Yup.string().required('Full description is required'),
});

const ProductForm = ({ initialValues, onSubmit, onCancel }) => {
    const { user } = useAuth();
    const defaultValues = initialValues || {
        product_name: '',
        product_url: '',
        skucode: '',
        categoryId: '',
        brand: '',
        sort_description: '',
        description: '',
        featuredproduct: 0,
        trendingproduct: 0,
        newarrivedproduct: 0,
        status: 1,
    };

    const sections = [
        { id: 'basic', name: 'Basic Details', icon: Package },
        { id: 'org', name: 'Organization', icon: Layout },
        { id: 'flags', name: 'Product Flags', icon: Tag },
        { id: 'status', name: 'Visibility', icon: ShieldCheck },
    ];

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden max-w-4xl mx-auto">
            {/* Header */}
            <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">{initialValues ? 'Edit Product' : 'Create New Product'}</h2>
                    <p className="text-sm text-gray-500">Fill in the details to list a new comic product.</p>
                </div>
                <button onClick={onCancel} className="p-3 hover:bg-white rounded-full text-gray-400 transition-colors shadow-sm">
                    <X size={24} />
                </button>
            </div>

            <Formik
                initialValues={defaultValues}
                validationSchema={ProductSchema}
                onSubmit={(values, { setSubmitting }) => {
                    setTimeout(() => {
                        onSubmit(values);
                        setSubmitting(false);
                        toast.success(`Product ${initialValues ? 'updated' : 'created'} successfully!`);
                    }, 800);
                }}
            >
                {({ isSubmitting, setFieldValue, values }) => (
                    <Form className="p-8 space-y-12">
                        {/* Basic Info Section */}
                        <section className="space-y-6">
                            <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                                <div className="w-8 h-8 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center">
                                    <Package size={18} />
                                </div>
                                <h3 className="font-bold text-gray-900 uppercase tracking-wider text-sm">Basic Information</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Product Name"
                                    name="product_name"
                                    placeholder="e.g. The Amazing Spiderman #1"
                                    required
                                    onChange={(e) => {
                                        setFieldValue('product_name', e.target.value);
                                        if (!initialValues) {
                                            setFieldValue('product_url', e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''));
                                        }
                                    }}
                                />
                                <Input label="Product URL" name="product_url" placeholder="spiderman-1" required />
                                <Input label="SKU Code" name="skucode" placeholder="COM-SPM-001" required />
                            </div>
                            <TextArea label="Short Description" name="sort_description" placeholder="A brief summary of the comic..." required />
                            <TextArea label="Full Description" name="description" placeholder="A detailed description of the comic's storyline, condition, etc." required />
                        </section>

                        {/* Organization Section */}
                        <section className="space-y-6">
                            <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                    <Layout size={18} />
                                </div>
                                <h3 className="font-bold text-gray-900 uppercase tracking-wider text-sm">Organization</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Select label="Category" name="categoryId" required>
                                    <option value="">Select Category</option>
                                    <option value="cat1">Marvel</option>
                                    <option value="cat2">DC</option>
                                </Select>
                                <Select label="Brand" name="brand" required>
                                    <option value="">Select Brand</option>
                                    <option value="b1">Marvel Comics</option>
                                    <option value="b2">DC Universe</option>
                                </Select>
                            </div>
                        </section>

                        {/* Flags Section - Hide for Dealers */}
                        {user?.role === 'admin' && (
                            <section className="space-y-6">
                                <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                                        <Tag size={18} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 uppercase tracking-wider text-sm">Product Highlights</h3>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    <label className="flex items-center gap-3 p-4 border border-gray-100 rounded-2xl cursor-pointer hover:bg-gray-50 transition-all">
                                        <input
                                            type="checkbox"
                                            checked={values.featuredproduct === 1}
                                            onChange={(e) => setFieldValue('featuredproduct', e.target.checked ? 1 : 0)}
                                            className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                        />
                                        <span className="text-sm font-bold text-gray-700">Featured</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-4 border border-gray-100 rounded-2xl cursor-pointer hover:bg-gray-50 transition-all">
                                        <input
                                            type="checkbox"
                                            checked={values.trendingproduct === 1}
                                            onChange={(e) => setFieldValue('trendingproduct', e.target.checked ? 1 : 0)}
                                            className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                        />
                                        <span className="text-sm font-bold text-gray-700">Trending</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-4 border border-gray-100 rounded-2xl cursor-pointer hover:bg-gray-50 transition-all">
                                        <input
                                            type="checkbox"
                                            checked={values.newarrivedproduct === 1}
                                            onChange={(e) => setFieldValue('newarrivedproduct', e.target.checked ? 1 : 0)}
                                            className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                        />
                                        <span className="text-sm font-bold text-gray-700">New Arrival</span>
                                    </label>
                                </div>
                            </section>
                        )}

                        {/* Visibility Section - Hide for Dealers */}
                        {user?.role === 'admin' && (
                            <section className="space-y-6">
                                <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                        <ShieldCheck size={18} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 uppercase tracking-wider text-sm">Visibility & Status</h3>
                                </div>

                                <div className="max-w-xs">
                                    <Select label="Status" name="status">
                                        <option value={1}>Active (Visible to users)</option>
                                        <option value={0}>Draft (Hidden from users)</option>
                                    </Select>
                                </div>
                            </section>
                        )}

                        {/* Actions */}
                        <div className="pt-10 border-t border-gray-50 flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="px-8 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-12 py-4 rounded-2xl font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-xl shadow-primary-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
                            >
                                <Save size={20} />
                                {isSubmitting ? 'Saving Product...' : 'Save Product'}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default ProductForm;
