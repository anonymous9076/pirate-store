import React from 'react';
import { Button } from './common/Button';
import { NavLink } from 'react-router-dom';

function Sitedis() {
  return (
    <div className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <h1>
              <span className="block text-sm font-semibold uppercase tracking-wide text-primary-600 sm:text-base lg:text-sm xl:text-base">
                Exclusive Collection
              </span>
              <span className="mt-1 block text-4xl tracking-tight font-extrabold sm:text-5xl xl:text-6xl">
                <span className="block text-gray-900">Comic</span>
                <span className="block text-primary-600">Store</span>
              </span>
            </h1>
            <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              Your One-Stop Destination for Exclusive Anime & Comic Merchandise. Set sail on an adventure with our collection of authentic, high-quality products inspired by the world's most beloved series.
            </p>
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-x-0 sm:space-x-4 space-y-4 sm:space-y-0">
              <NavLink to="/sc">
                <Button size="lg" className="w-full sm:w-auto px-8">
                  Shop Now
                </Button>
              </NavLink>
              <NavLink to="/si/featured">
                <Button variant="outline" size="lg" className="w-full sm:w-auto px-8">
                  View Featured
                </Button>
              </NavLink>
            </div>

            <div className="mt-8 flex items-center space-x-6">
              <div className="flex -space-x-2 overflow-hidden">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`}
                    alt="User"
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-500">
                Joined by <span className="text-gray-900 font-bold">10k+</span> comic fans worldwide
              </p>
            </div>
          </div>

          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-2xl shadow-2xl lg:max-w-md overflow-hidden animate-float">
              <img
                className="w-full"
                src="https://images.unsplash.com/photo-1588497859490-85d1c17db96d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                alt="Comic collection"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/20 to-transparent mix-blend-multiply" />
            </div>

            {/* Decorative background elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-700" />
          </div>
        </div>
      </div>

      {/* Background patterns */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 blur-3xl opacity-10">
        <div className="aspect-[1000/1000] w-[50rem] bg-gradient-to-tr from-primary-400 to-accent-400" />
      </div>
    </div>
  );
}

export default Sitedis;