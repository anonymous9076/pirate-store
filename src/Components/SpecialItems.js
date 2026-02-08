import React from 'react';
import { useProducts } from '../hooks/useProducts';
import { Link } from 'react-router-dom';
import { Loader } from './common/Loader';

function SpecialItems() {
    const { data: productsData, isLoading } = useProducts();
    const allData = productsData?.data || [];

    const under500 = allData.filter((p) => p.selling_price <= 500).slice(0, 4);
    const featured = allData.filter((p) => p.isFeatured).slice(0, 4);

    if (isLoading) return <div className="py-8"><Loader /></div>;

    const ProductGrid = ({ title, products }) => (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden glass p-6 transition-all duration-300 hover:shadow-2xl border border-white/40">
            <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">
                {title}
            </h3>
            <div className="grid grid-cols-2 gap-4">
                {products.map((p) => (
                    <Link
                        key={p._id}
                        to={`/si/${p._id}`}
                        className="group block relative aspect-square bg-gray-100 rounded-lg overflow-hidden"
                    >
                        <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2">
                            <span className="text-white text-[10px] font-bold uppercase tracking-wider bg-primary-600 px-2 py-1 rounded">
                                View Detail
                            </span>
                        </div>
                    </Link>
                ))}
                {products.length === 0 && (
                    <div className="col-span-2 py-8 text-center text-gray-400 text-sm">
                        No items found
                    </div>
                )}
            </div>
            <Link
                to="/sc"
                className="mt-6 block text-center text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors uppercase tracking-widest"
            >
                See More &rarr;
            </Link>
        </div>
    );

    return (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <ProductGrid
                        title="Best Under $500"
                        products={under500}
                    />
                    <ProductGrid
                        title="Featured Essentials"
                        products={featured}
                    />
                </div>
            </div>
        </section>
    );
}

export default SpecialItems;