export const Loader = ({ size = 'md', fullScreen = false }) => {
    const sizes = {
        sm: 'h-8 w-8',
        md: 'h-12 w-12',
        lg: 'h-16 w-16',
    };

    const loader = (
        <div className="flex items-center justify-center">
            <div className={`${sizes[size]} relative`}>
                <div className="absolute inset-0 border-4 border-primary-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-primary-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
                {loader}
            </div>
        );
    }

    return loader;
};

export const SkeletonCard = () => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-300"></div>
            <div className="p-4">
                <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-300 rounded w-full"></div>
            </div>
        </div>
    );
};

export const SkeletonText = ({ lines = 3 }) => {
    return (
        <div className="animate-pulse space-y-2">
            {Array.from({ length: lines }).map((_, index) => (
                <div
                    key={index}
                    className={`h-4 bg-gray-300 rounded ${index === lines - 1 ? 'w-2/3' : 'w-full'
                        }`}
                ></div>
            ))}
        </div>
    );
};
