"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiHeart, FiEye, FiShoppingBag, FiStar, FiShoppingCart } from "react-icons/fi";
import { Product } from '@/src/lib/data'; 
interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col h-full"
    >
      {/* Product Image & Badges */}
      <div className="relative h-[280px] w-full bg-[#F5F5F5] overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Full Rounded Tag */}
        <span className={`absolute top-3 right-3 ${product.tagColor} text-white text-[10px] uppercase px-4 py-1.5 rounded-full font-bold shadow-sm`}>
          {product.tag}
        </span>

        {/* Hover Actions - Without Compare Button */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button title="Add to Wishlist" className="p-3 bg-white text-[#11213e] hover:bg-[#1a1305] hover:text-white rounded-full shadow-md transition-colors">
            <FiHeart size={16} />
          </button>
          <button title="Quick View" className="p-3 bg-white text-[#11213e] hover:bg-[#1a1305] hover:text-white rounded-full shadow-md transition-colors">
            <FiEye size={16} />
          </button>
          <button title="Add to Cart" className="p-3 bg-white text-[#11213e] hover:bg-[#1a1305] hover:text-white rounded-full shadow-md transition-colors">
            <FiShoppingCart size={16} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex-grow relative">
        <h3 className="text-[16px] font-bold text-[#11213e] mb-1 truncate">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-orange-400">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} size={12} className={i < product.rating ? "fill-current" : "text-gray-300"} />
            ))}
          </div>
          <span className="text-[11px] text-gray-400">({product.reviews})</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="text-[18px] font-bold text-[#11213e]">{product.price}</span>
          
          {/* Action Button at Corner */}
          <button className="absolute bottom-0 right-0 bg-[#11213e] text-white p-4 rounded-tl-2xl hover:bg-black transition-colors shadow-lg">
            <FiShoppingBag size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;