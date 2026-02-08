import React from 'react';
import { useFrontendCategories } from '../hooks/useCategories';
import { NavLink } from 'react-router-dom';
import { Loader } from './common/Loader';

function Category() {
    const { data: categoriesData, isLoading } = useFrontendCategories();
    const categories = categoriesData?.data || [];

    if (isLoading) return <div className="py-8"><Loader /></div>;

    return (
        <div className="bg-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-display font-extrabold text-gray-900 mb-8 tracking-tight">
                    Shop by <span className="text-primary-600">Category</span>
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
                    {categories.map((cat) => (
                        <NavLink
                            key={cat._id}
                            to={`/sc?category=${cat.slug}`}
                            className="group flex flex-col items-center space-y-3 transition-transform duration-300 hover:-translate-y-2"
                        >
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gray-100 ring-4 ring-transparent group-hover:ring-primary-100 group-hover:shadow-xl transition-all duration-300">
                                <img
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    src={cat.image || 'https://via.placeholder.com/150?text=Category'}
                                    alt={cat.name}
                                />
                            </div>
                            <span className="text-sm font-semibold text-gray-700 group-hover:text-primary-600 transition-colors uppercase tracking-wider text-center px-1">
                                {cat.name}
                            </span>
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Category;