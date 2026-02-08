import React, { useRef } from 'react';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';
import ItemContainer from './ItemContainer';
import { useDeals } from '../hooks/useProducts';
import { SkeletonCard } from './common/Loader';

const Deals = () => {
  const listRef = useRef(null);
  const { data: dealsData, isLoading, isError } = useDeals();

  const handleScroll = (direction) => {
    const list = listRef.current;
    if (list) {
      const scrollAmount = list.clientWidth * 0.8;
      list.scrollBy({
        left: direction === 'prev' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const deals = dealsData?.data || [];

  if (isError) return null;

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight">
              Flash <span className="text-accent-500">Deals</span>
            </h2>
            <p className="text-gray-500 mt-1">Limited time offers you can't miss!</p>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => handleScroll('prev')}
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm"
              aria-label="Previous"
            >
              <BsChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll('next')}
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm"
              aria-label="Next"
            >
              <BsChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={listRef}
          className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="min-w-[280px] sm:min-w-[320px] snap-start">
                <SkeletonCard />
              </div>
            ))
          ) : (
            deals.map((item) => (
              <div key={item._id} className="min-w-[280px] sm:min-w-[320px] snap-start animate-fade-in">
                <ItemContainer
                  name={item.name}
                  id={item._id}
                  dis={item.discount}
                  pic={item.image}
                  price={item.selling_price}
                  rating={item.rating}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Deals;