import React from 'react';
import ItemContainer from './ItemContainer';
import { useTopRatedProducts } from '../hooks/useProducts';
import { Loader } from './common/Loader';

function TopRated() {
  const { data: topRatedData, isLoading, isError } = useTopRatedProducts();
  const toprated = topRatedData?.data || [];

  if (isLoading) return <div className="py-12"><Loader /></div>;
  if (isError) return null;

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            Highest <span className="text-primary-600">Rated</span>
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Top picks based on community feedback and expert reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {toprated.map((p) => (
            <ItemContainer
              key={p._id}
              name={p.name}
              id={p._id}
              rating={p.rating}
              pic={p.image}
              price={p.selling_price}
              dis={p.discount}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopRated;