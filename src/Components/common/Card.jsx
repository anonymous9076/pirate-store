export const Card = ({ children, className = '', hover = true, ...props }) => {
    const hoverClass = hover ? 'card-hover' : '';

    return (
        <div
            className={`bg-white rounded-xl shadow-lg overflow-hidden ${hoverClass} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardImage = ({ src, alt, className = '' }) => {
    return (
        <div className={`relative overflow-hidden bg-gray-200 ${className}`}>
            <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                loading="lazy"
            />
        </div>
    );
};

export const CardBody = ({ children, className = '' }) => {
    return (
        <div className={`p-4 ${className}`}>
            {children}
        </div>
    );
};

export const CardTitle = ({ children, className = '' }) => {
    return (
        <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${className}`}>
            {children}
        </h3>
    );
};

export const CardText = ({ children, className = '' }) => {
    return (
        <p className={`text-gray-600 text-sm ${className}`}>
            {children}
        </p>
    );
};
