"use client";

import React from 'react';
import { FiArrowRight } from "react-icons/fi";
import Container from '../../shared/container/Container';
import { products } from '@/src/lib/data';
import ProductCard from '../../shared/card/ProductCard';

const TopProducts = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        {/* Main Box Wrapper */}
        <div className="bg-[#11213e] rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Top Products
              </h2>
              <p className="text-gray-400 max-w-md">
                Explore our most popular and trending fashion pieces selected just for you.
              </p>
            </div>
            
            <button className="hidden md:flex items-center gap-2 text-white hover:text-orange-400 transition-colors font-medium">
              View All Products <FiArrowRight />
            </button>
          </div>

          {/* Products Grid Calling Child Component */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Mobile View All Button */}
          <div className="mt-12 text-center md:hidden">
            <button className="inline-flex items-center gap-2 bg-white text-[#11213e] px-8 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all shadow-lg">
              View All Products <FiArrowRight />
            </button>
          </div>
          
        </div>
      </Container>
    </section>
  );
};

export default TopProducts;