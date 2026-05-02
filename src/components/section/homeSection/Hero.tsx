import React from 'react';
import { ArrowRight } from 'lucide-react';
import HeroImages from './HeroImages';

const Hero = () => {
  return (
    <section className="bg-[#FAF7F2] pt-20 pb-10">
      <div className="flex flex-col items-center text-center px-6">
        {/* Decorative Star & Top Label */}
        <div className="flex flex-col items-center mb-6">
          <div className="text-[#d9c5b2] mb-4">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L14.5 9H22L16 14L18.5 21L12 17L5.5 21L8 14L2 9H9.5L12 2Z" />
            </svg>
          </div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-gray-500 font-medium">
            New Arrivals, 2026
          </span>
        </div>
        
        {/* Main Heading - Focused into one line for desktop */}
        <h1 className="text-4xl md:text-5xl lg:text-[64px] font-bold text-[#1a1305] tracking-tight mb-8">
          Your Source for Trendsetting Fashion
        </h1>
        
        {/* Sub-headline - Made wider and more readable */}
        <p className="text-gray-600 text-sm md:text-[17px] max-w-[850px] mb-10 leading-[1.6] font-normal px-4">
          Whether you're looking for bold statements or timeless classics, our selection 
          offers something for every fashion-forward individual. Stay stylish, stay ahead, 
          and find your next favorite outfit here.
        </p>

        {/* Pill Button */}
        <button className="bg-[#1a1305] text-white px-8 py-3.5 rounded-full flex items-center gap-3 hover:opacity-90 transition-all">
          <span className="text-[15px] font-medium ml-2">New Collection</span>
          <div className="bg-white rounded-full p-1.5">
            <ArrowRight className="w-3.5 h-3.5 text-black" />
          </div>
        </button>
      </div>

      <HeroImages />
    </section>
  );
};

export default Hero;