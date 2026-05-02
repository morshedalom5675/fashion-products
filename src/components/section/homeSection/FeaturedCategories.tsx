"use client";

import React from "react";
import Image from "next/image";
import Container from "../../shared/container/Container";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Men's Wear",
    count: "450 Items",
    image:
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=2071&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Women's Fashion",
    count: "680 Items",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Winter Collection",
    count: "210 Items",
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Traditional Wear",
    count: "320 Items",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Kids Fashion",
    count: "150 Items",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=1964&auto=format&fit=crop",
  },
];

const FeaturedCategories = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1305] mb-3">
              Featured Categories
            </h2>
            <p className="text-gray-500 text-[16px]">
              Explore our curated collections of premium fashion essentials
              designed for your unique style.
            </p>
          </div>
          {/* Button with Secondary Golden Color on Hover */}
           <button className="bg-[#1a1305] text-white px-8 py-3.5 rounded-full flex items-center gap-3 hover:opacity-90 transition-all">
          <span className="text-[15px] font-medium ml-2">View All Categories</span>
          <div className="bg-white rounded-full p-1.5">
            <ArrowRight className="w-3.5 h-3.5 text-black" />
          </div>
        </button>
        </div>

        {/* Minimal Grid - 5 Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group cursor-pointer bg-[#faf7f2] p-3 rounded-sm border border-gray-100 transition-all duration-300 hover:shadow-md"
            >
              {/* Image Box */}
              <div className="relative h-[280px] w-full mb-4 overflow-hidden rounded-sm">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Info Section - Matches image_a325a4 structure but with Golden Color */}
              <div className="flex justify-between items-center bg-white p-4 rounded-sm border border-gray-50 transition-colors group-hover:border-[#D4AF37]/20">
                <div className="overflow-hidden">
                  <h3 className="text-[16px] font-bold text-[#1a1305] group-hover:text-red-500 transition-colors duration-300 truncate">
                    {cat.title}
                  </h3>
                  <p className="text-[12px] text-gray-400 mt-0.5">
                    {cat.count}
                  </p>
                </div>
                <div className="bg-[#1a1305] group-hover:bg-red-500 p-1.5 rounded-full text-white transition-all duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedCategories;
