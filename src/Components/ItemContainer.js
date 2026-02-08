import React from 'react';
import { Link } from 'react-router-dom';
import BasicRating from './RatingStars';
import { Button } from './common/Button';
import { motion } from 'framer-motion';

function ItemContainer({ name, price, rating, pic, dis, id }) {
  // Calculate original price if discount exists (mock calculation for UI)
  const originalPrice = dis ? Math.round(price / (1 - dis / 100)) : null;

  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col h-full"
    >
      <Link to={`/si/${id}`} className="block relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
          src={pic}
          alt={name}
        />
        {dis > 0 && (
          <div className="absolute top-4 left-4 bg-accent-600 text-white text-[10px] font-black px-2 py-1 rounded-full shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform">
            {dis}% OFF
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <BasicRating star={Math.round(rating || 4)} size="sm" />
        </div>

        <Link to={`/si/${id}`} className="flex-1">
          <h3 className="text-sm font-bold text-gray-800 line-clamp-2 mb-2 group-hover:text-primary-600 transition-colors uppercase tracking-tight leading-tight">
            {name}
          </h3>
        </Link>

        <div className="mt-4 flex flex-col space-y-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-xl font-bold text-primary-700">${price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-400 line-through">${originalPrice}</span>
            )}
          </div>

          <Link to={`/si/${id}`}>
            <Button size="sm" className="w-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              Buy Now
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default ItemContainer;