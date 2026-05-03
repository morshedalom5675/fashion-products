"use client";

import React from "react";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import Container from "../../shared/container/Container";

import img1 from "../../../assets/image/panjabi.png";
import img2 from "../../../assets/image/sharee-offer.png";
import { ArrowRight } from "lucide-react";

const OfferSection = () => {
  return (
    <section className="py-12 bg-white">
      <Container>
        {/* Top Two Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Banner 1 - Panjabi Offer */}
          <div className="relative h-[250px] md:h-[300px] rounded-2xl overflow-hidden group">
            <Image
              src={img1}
              alt="Panjabi Offer Banner"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">
              <button className="flex items-center gap-2 text-[#1a1305] font-bold border-b-2 border-[#1a1305] pb-1 hover:text-orange-600 hover:border-orange-600 transition-all">
                Shop Now <FiArrowRight />
              </button>
            </div>
          </div>

          {/* Banner 2 - Sharee Offer */}
          <div className="relative h-[250px] md:h-[300px] rounded-2xl overflow-hidden group">
            <Image
              src={img2}
              alt="Sharee Offer Banner"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">
              <button className="bg-[#11213e] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-black transition-all shadow-lg flex items-center gap-2">
                Shop Now <FiArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Coupon Section */}
        <div className="bg-[#11213e] rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full animate-[shimmer_5s_infinite]" />

          <div className="relative z-10 flex flex-col items-center">
            <span className="text-orange-500 font-bold tracking-[0.2em] text-[12px] uppercase mb-4 block">
              Black Friday Sale 20%
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Save Up to <span className="text-orange-500">_</span>50% with{" "}
              <br className="hidden md:block" /> Our Coupons
            </h2>

            {/* Centered Button using mx-auto */}
            <button className="bg-[#ff4d4d] text-white px-10 py-4 rounded-full flex items-center gap-3 hover:bg-[#e64444] transition-all shadow-xl group mx-auto">
              <span className="text-[15px] font-medium ml-1">
                View All Items
              </span>
              <div className="bg-white rounded-full p-1.5 transition-transform group-hover:translate-x-1">
                <ArrowRight className="w-3.5 h-3.5 text-[#ff4d4d]" />
              </div>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default OfferSection;