import React from 'react';
import { useField } from 'formik';
import clsx from 'clsx';

export const Input = ({ label, ...props }) => {
    const [field, meta] = useField(props);
    const isError = meta.touched && meta.error;

    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-bold text-gray-700">
                    {label} {props.required && <span className="text-red-500">*</span>}
                </label>
            )}
            <input
                {...field}
                {...props}
                className={clsx(
                    "w-full px-4 py-3 rounded-xl border transition-all outline-none text-gray-900 font-medium",
                    isError
                        ? "border-red-500 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500"
                )}
            />
            {isError && (
                <p className="text-xs font-bold text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    );
};

export const TextArea = ({ label, ...props }) => {
    const [field, meta] = useField(props);
    const isError = meta.touched && meta.error;

    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-bold text-gray-700">
                    {label} {props.required && <span className="text-red-500">*</span>}
                </label>
            )}
            <textarea
                {...field}
                {...props}
                className={clsx(
                    "w-full px-4 py-3 rounded-xl border transition-all outline-none text-gray-900 font-medium min-h-[120px]",
                    isError
                        ? "border-red-500 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500"
                )}
            />
            {isError && (
                <p className="text-xs font-bold text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    );
};

export const Select = ({ label, children, ...props }) => {
    const [field, meta] = useField(props);
    const isError = meta.touched && meta.error;

    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-bold text-gray-700">
                    {label} {props.required && <span className="text-red-500">*</span>}
                </label>
            )}
            <select
                {...field}
                {...props}
                className={clsx(
                    "w-full px-4 py-3 rounded-xl border transition-all outline-none text-gray-900 font-medium appearance-none bg-no-repeat bg-[right_1rem_center]",
                    isError
                        ? "border-red-500 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500"
                )}
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '1.2em' }}
            >
                {children}
            </select>
            {isError && (
                <p className="text-xs font-bold text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    );
};
