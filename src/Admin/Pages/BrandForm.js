import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input, TextArea, Select } from '../Components/FormFields';
import { Save, X, Upload, Globe, FileText, Type } from 'lucide-react';
import toast from 'react-hot-toast';

const BrandSchema = Yup.object().shape({
    name: Yup.string().required('Brand name is required'),
    slug: Yup.string().required('Slug is required'),
    description: Yup.string(),
    website: Yup.string().url('Must be a valid URL'),
    status: Yup.number().required(),
});

const BrandForm = ({ initialValues, onCancel }) => {
    const defaultValues = initialValues || {
        name: '',
        slug: '',
        description: '',
        website: '',
        status: 1,
        logo: null
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-8 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{initialValues ? 'Edit Brand' : 'Register New Brand'}</h2>
                    <p className="text-sm text-gray-500">Create an identity for your comic products.</p>
                </div>
                <button onClick={onCancel} className="p-2 hover:bg-white rounded-full text-gray-400 transition-colors">
                    <X size={20} />
                </button>
            </div>

            <Formik
                initialValues={defaultValues}
                validationSchema={BrandSchema}
                onSubmit={(values, { setSubmitting }) => {
                    setTimeout(() => {
                        console.log('Brand Data:', values);
                        setSubmitting(false);
                        toast.success(`Brand ${initialValues ? 'updated' : 'registered'} successfully!`);
                        onCancel();
                    }, 1000);
                }}
            >
                {({ isSubmitting, setFieldValue, values }) => (
                    <Form className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Brand Name"
                                name="name"
                                placeholder="e.g. Marvel Comics"
                                required
                                onChange={(e) => {
                                    setFieldValue('name', e.target.value);
                                    if (!initialValues) {
                                        setFieldValue('slug', e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''));
                                    }
                                }}
                            />
                            <Input label="Slug" name="slug" placeholder="marvel" required />
                        </div>

                        <TextArea label="Brand Description" name="description" placeholder="Describe the focus or history of this comic brand..." />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Website URL" name="website" placeholder="https://..." />
                            <Select label="Status" name="status">
                                <option value={1}>Active</option>
                                <option value={0}>Inactive</option>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Brand Logo</label>
                            <label className="w-full h-32 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-all group">
                                <Upload size={24} className="text-gray-300 group-hover:text-primary-500 mb-2" />
                                <span className="text-xs font-bold text-gray-500">Click to upload brand logo</span>
                                <input type="file" className="hidden" onChange={(e) => setFieldValue('logo', e.target.files[0])} />
                            </label>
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
                                {isSubmitting ? 'Registering...' : 'Save Brand'}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default BrandForm;
