import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input, Select } from '../Components/FormFields';
import { motion } from 'framer-motion';
import { Save, X, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

const CategorySchema = Yup.object().shape({
    name: Yup.string().required('Category name is required'),
    slug: Yup.string().required('Slug is required'),
    isActive: Yup.number().oneOf([0, 1]).default(1),
});

const CategoryForm = ({ initialValues, onSubmit, onCancel }) => {
    const defaultValues = initialValues || {
        name: '',
        slug: '',
        isActive: 1,
        image: null,
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{initialValues ? 'Edit Category' : 'Add New Category'}</h2>
                    <p className="text-sm text-gray-500">Define a new category for your comic collection.</p>
                </div>
                <button onClick={onCancel} className="p-2 hover:bg-white rounded-full text-gray-400 transition-colors">
                    <X size={20} />
                </button>
            </div>

            <Formik
                initialValues={defaultValues}
                validationSchema={CategorySchema}
                onSubmit={(values, { setSubmitting }) => {
                    setTimeout(() => {
                        onSubmit(values);
                        setSubmitting(false);
                        toast.success(`Category ${initialValues ? 'updated' : 'created'} successfully!`);
                    }, 500);
                }}
            >
                {({ isSubmitting, setFieldValue, values }) => (
                    <Form className="p-8 space-y-6">
                        <div className="grid grid-cols-1 gap-6">
                            <Input
                                label="Category Name"
                                name="name"
                                placeholder="e.g. Marvel Universe"
                                required
                                onChange={(e) => {
                                    setFieldValue('name', e.target.value);
                                    if (!initialValues) {
                                        setFieldValue('slug', e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''));
                                    }
                                }}
                            />

                            <Input
                                label="Slug"
                                name="slug"
                                placeholder="marvel-universe"
                                required
                            />

                            <Select label="Status" name="isActive">
                                <option value={1}>Active</option>
                                <option value={0}>Inactive</option>
                            </Select>

                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700">Category Image</label>
                                <div className="flex items-center gap-6 p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:bg-gray-50 transition-all group cursor-pointer relative">
                                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-primary-50 group-hover:text-primary-500 transition-colors">
                                        <Upload size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">Upload Image</p>
                                        <p className="text-xs text-gray-500">JPG, PNG or WEBP. Max 2MB.</p>
                                    </div>
                                    <input
                                        type="file"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) setFieldValue('image', file);
                                        }}
                                    />
                                    {values.image && (
                                        <div className="ml-auto text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                                            {values.image.name || 'Image Selected'}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-50 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-8 py-3 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-600/20 flex items-center gap-2 transition-all disabled:opacity-50"
                            >
                                <Save size={18} />
                                {isSubmitting ? 'Saving...' : 'Save Category'}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default CategoryForm;
