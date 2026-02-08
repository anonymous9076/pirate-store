import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input, Select } from '../Components/FormFields';
import { Save, X, Upload, Link as LinkIcon, Layers } from 'lucide-react';
import toast from 'react-hot-toast';

const BannerSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    sequence: Yup.number().required('Sequence is required').min(1),
    status: Yup.number().required('Status is required'),
});

const BannerForm = ({ initialValues, onCancel }) => {
    const defaultValues = initialValues || {
        title: '',
        sequence: 1,
        status: 1,
        link: '',
        image: null
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{initialValues ? 'Edit Banner' : 'Create New Banner'}</h2>
                    <p className="text-sm text-gray-500">upload promotional graphics for the home slider.</p>
                </div>
                <button onClick={onCancel} className="p-2 hover:bg-white rounded-full text-gray-400 transition-colors">
                    <X size={20} />
                </button>
            </div>

            <Formik
                initialValues={defaultValues}
                validationSchema={BannerSchema}
                onSubmit={(values, { setSubmitting }) => {
                    setTimeout(() => {
                        console.log('Banner Values:', values);
                        setSubmitting(false);
                        toast.success(`Banner ${initialValues ? 'updated' : 'created'} successfully!`);
                        onCancel();
                    }, 1000);
                }}
            >
                {({ isSubmitting, setFieldValue, values }) => (
                    <Form className="p-8 space-y-6">
                        <div className="space-y-4">
                            <Input label="Banner Title" name="title" placeholder="e.g. Summer Collection Sale" required />

                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Display Sequence" name="sequence" type="number" required />
                                <Select label="Status" name="status">
                                    <option value={1}>Active</option>
                                    <option value={0}>Draft / Hidden</option>
                                </Select>
                            </div>

                            <Input label="Target Link (Optional)" name="link" placeholder="/sc?category=marvel" />

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Banner Graphics</label>
                                <label className="w-full aspect-[21/9] border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-all group">
                                    <Upload size={32} className="text-gray-300 group-hover:text-primary-500 mb-2" />
                                    <span className="text-sm font-bold text-gray-500">Click or Drag to upload banner</span>
                                    <span className="text-[10px] text-gray-400 mt-1 uppercase">Recommended: 1600x600px</span>
                                    <input type="file" className="hidden" onChange={(e) => setFieldValue('image', e.target.files[0])} />
                                </label>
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
                                {isSubmitting ? 'Saving...' : 'Save Banner'}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default BannerForm;
