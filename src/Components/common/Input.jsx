export const Input = ({
    label,
    error,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`mb-4 ${containerClassName}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}
            <input
                className={`
          w-full px-4 py-2.5 rounded-lg border
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary-500'}
          focus:outline-none focus:ring-2 focus:border-transparent
          transition-all duration-200
          placeholder-gray-400
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};

export const Select = ({
    label,
    error,
    options = [],
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`mb-4 ${containerClassName}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}
            <select
                className={`
          w-full px-4 py-2.5 rounded-lg border
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary-500'}
          focus:outline-none focus:ring-2 focus:border-transparent
          transition-all duration-200
          ${className}
        `}
                {...props}
            >
                {options.map((option, index) => (
                    <option key={index} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};

export const Textarea = ({
    label,
    error,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`mb-4 ${containerClassName}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}
            <textarea
                className={`
          w-full px-4 py-2.5 rounded-lg border
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary-500'}
          focus:outline-none focus:ring-2 focus:border-transparent
          transition-all duration-200
          placeholder-gray-400
          resize-none
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};
