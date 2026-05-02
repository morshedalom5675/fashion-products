"use client";

import React from 'react';
import Image from 'next/image';
import bannerImg from '@/src/app/assets/image/child-banner.png'; 
import { ArrowRight } from 'lucide-react';
import Container from '../../shared/container/Container';

const PromoSection = () => {
  return (
    <section className="py-16 font-jakarta">
      <Container>
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1305] tracking-tight">
            Exclusive Deals
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-[16px]">
            Discover our handpicked deals and seasonal collections tailored just for you. 
            Stay ahead with the latest trends at unbeatable prices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          
          {/* Left Side: Large Banner */}
          <div className="lg:col-span-6 relative bg-[#11213e] rounded-[32px] overflow-hidden min-h-[500px] flex items-end shadow-sm border border-stone-100">
            <div className="absolute inset-0 z-0">
              <Image 
                src={bannerImg} 
                alt="Promo Banner" 
                fill
                className="object-contain" 
                placeholder="blur"
                priority
              />
            </div>
            
            {/* Button Container */}
            <div className="relative z-20 p-10 md:p-14 w-full">
              <button className="bg-[#ff4d4d] text-white px-8 py-3.5 rounded-full flex items-center gap-3 hover:bg-[#e64444] transition-all shadow-xl group">
                <span className="text-[15px] font-medium ml-1">Shop Now</span>
                <div className="bg-white rounded-full p-1.5 transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-3.5 h-3.5 text-[#ff4d4d]" />
                </div>
              </button>
            </div>
          </div>

          {/* Right Side: Minimal Offer Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-[#FAF7F2] border border-transparent rounded-[32px] p-8 flex-1 flex flex-col justify-center transition-all group cursor-pointer hover:border-[#1a1305]/10 hover:shadow-md">
              <h4 className="text-2xl font-bold text-[#1a1305] mb-3">Seasonal Offers</h4>
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                Get the best deals on our new arrivals this season. Limited time only.
              </p>
              <div className="flex items-center gap-2 text-[#1a1305] font-bold text-sm uppercase tracking-wider">
                <span className="border-b-2 border-[#1a1305]/20 group-hover:border-[#1a1305] transition-all pb-0.5">
                  View Collection
                </span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div className="bg-[#FAF7F2] border border-transparent rounded-[32px] p-8 flex-1 flex flex-col justify-center transition-all group cursor-pointer hover:border-[#1a1305]/10 hover:shadow-md">
              <h4 className="text-2xl font-bold text-[#1a1305] mb-3">Member Exclusive</h4>
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                Sign up today and get an extra 10% discount on your first purchase.
              </p>
              <div className="flex items-center gap-2 text-[#1a1305] font-bold text-sm uppercase tracking-wider">
                <span className="border-b-2 border-[#1a1305]/20 group-hover:border-[#1a1305] transition-all pb-0.5">
                  Join Now
                </span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default PromoSection;