import React, { useState, useEffect } from 'react';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80',
    title: 'New Arrivals',
    subtitle: 'Fresh picks from the world of comics'
  },
  {
    image: 'https://images.unsplash.com/photo-1550100136-e092101726f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80',
    title: 'Legendary Heroes',
    subtitle: 'Classic collectibles you will love'
  },
  {
    image: 'https://images.unsplash.com/photo-1541873676947-0744d6141324?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80',
    title: 'Epic Adventures',
    subtitle: 'Start your journey today'
  }
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prev = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="relative group overflow-hidden bg-gray-900 h-[300px] sm:h-[400px] lg:h-[500px]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-8 sm:px-16 lg:px-24">
            <div className={`max-w-xl transition-all duration-700 delay-300 transform ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-4">
                {slide.title}
              </h2>
              <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-md">
                {slide.subtitle}
              </p>
              <button className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl">
                Learn More
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <BsChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <BsChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === current ? 'bg-primary-500 w-8' : 'bg-white/50 hover:bg-white'
              }`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;