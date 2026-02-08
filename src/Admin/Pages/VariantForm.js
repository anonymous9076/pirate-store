import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input, Select } from '../Components/FormFields';
import { Save, X, BookOpen, Truck, IndianRupee, Database, Trash2, Upload, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const VariantSchema = Yup.object().shape({
    Pages: Yup.string().required('Number of pages/details is required'),
    mrp_price: Yup.number().required('MRP is required').min(0, 'Must be positive'),
    selling_price: Yup.number().required('Selling price is required').min(0, 'Must be positive'),
    stock: Yup.number().required('Stock is required').min(0, 'Must be positive'),
    skucode: Yup.string().required('Variant SKU is required'),
});

const VariantForm = ({ initialValues, onSubmit, onCancel }) => {
    const defaultValues = initialValues || {
        Pages: '',
        weight: '',
        weight_type: 'gm',
        mrp_price: '',
        selling_price: '',
        stock: 0,
        skucode: '',
        status: 1,
        variant_images: [],
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{initialValues ? 'Edit Variant' : 'Add Product Variant'}</h2>
                    <p className="text-sm text-gray-500">Configure pricing and stock for specific comic versions.</p>
                </div>
                <button onClick={onCancel} className="p-2 hover:bg-white rounded-full text-gray-400 transition-colors">
                    <X size={20} />
                </button>
            </div>

            <Formik
                initialValues={defaultValues}
                validationSchema={VariantSchema}
                onSubmit={(values, { setSubmitting }) => {
                    setTimeout(() => {
                        onSubmit(values);
                        setSubmitting(false);
                        toast.success(`Variant ${initialValues ? 'updated' : 'added'} successfully!`);
                    }, 600);
                }}
            >
                {({ isSubmitting, setFieldValue, values }) => (
                    <Form className="p-8 space-y-8">
                        {/* Comic Specifics */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                <BookOpen size={18} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Comic Details</h3>
                            </div>
                            <Input label="Pages / Version" name="Pages" placeholder="e.g. 32 Pages, First Print" required />

                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Weight" name="weight" type="number" placeholder="Value" />
                                <Select label="Unit" name="weight_type">
                                    <option value="gm">gm</option>
                                    <option value="kg">kg</option>
                                    <option value="ml">ml</option>
                                </Select>
                            </div>
                        </div>

                        {/* Pricing & Stock */}
                        <div className="space-y-4 pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-2 text-primary-600 mb-2">
                                <IndianRupee size={18} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Pricing & Stock</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="MRP Price" name="mrp_price" type="number" placeholder="0.00" required />
                                <Input label="Selling Price" name="selling_price" type="number" placeholder="0.00" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Stock Quantity" name="stock" type="number" placeholder="0" required />
                                <Input label="Variant SKU" name="skucode" placeholder="SKU-VAR-001" required />
                            </div>
                        </div>

                        {/* Image Upload */}
                        <div className="space-y-4 pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-2 text-amber-600 mb-2">
                                <Upload size={18} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Variant Images</h3>
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                <label className="aspect-square border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-all group">
                                    <Plus size={20} className="text-gray-300 group-hover:text-amber-500" />
                                    <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">Add</span>
                                    <input type="file" multiple className="hidden"
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files);
                                            setFieldValue('variant_images', [...values.variant_images, ...files]);
                                        }}
                                    />
                                </label>
                                {values.variant_images.map((img, idx) => (
                                    <div key={idx} className="aspect-square bg-gray-50 rounded-2xl border border-gray-100 relative overflow-hidden group">
                                        <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400 font-bold overflow-hidden text-center p-2">
                                            {img.name || `Image ${idx + 1}`}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setFieldValue('variant_images', values.variant_images.filter((_, i) => i !== idx))}
                                            className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X size={10} />
                                        </button>
                                    </div>
                                ))}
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
                                {isSubmitting ? 'Saving...' : 'Save Variant'}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default VariantForm;
