"use client";

import React from 'react';
import Image from 'next/image'; // Next.js এর ইমেজ কম্পোনেন্ট ইমপোর্ট
import Container from '../../shared/container/Container';

// লোগো ইমপোর্ট
import NikeLogo from '../../../app/assets/brandsLogo/Nike.svg';
import AdidasLogo from '../../../app/assets/brandsLogo/Adidas.svg';
import ZaraLogo from '../../../app/assets/brandsLogo/Zara.svg';
import GucciLogo from '../../../app/assets/brandsLogo/Gucci.svg';
import PumaLogo from '../../../app/assets/brandsLogo/Puma.svg';
import LVLogo from '../../../app/assets/brandsLogo/Louis_Vuitton.svg';
import JordanLogo from '../../../app/assets/brandsLogo/Jordan.svg';
import HMLogo from '../../../app/assets/brandsLogo/H&M.svg';
import ConverseLogo from '../../../app/assets/brandsLogo/Converse.svg';
import CKLogo from '../../../app/assets/brandsLogo/Calvin_Klein.svg';
import NBLogo from '../../../app/assets/brandsLogo/New_Balance.svg';
import DiorLogo from '../../../app/assets/brandsLogo/Christian_Dior.svg';

const brands = [
  { id: 1, name: 'Nike', logo: NikeLogo },
  { id: 2, name: 'Adidas', logo: AdidasLogo },
  { id: 3, name: 'Zara', logo: ZaraLogo },
  { id: 4, name: 'Gucci', logo: GucciLogo },
  { id: 5, name: 'Puma', logo: PumaLogo },
  { id: 6, name: 'Louis Vuitton', logo: LVLogo },
  { id: 7, name: 'Jordan', logo: JordanLogo },
  { id: 8, name: 'H&M', logo: HMLogo },
  { id: 9, name: 'Converse', logo: ConverseLogo },
  { id: 10, name: 'Calvin Klein', logo: CKLogo },
  { id: 11, name: 'New Balance', logo: NBLogo },
  { id: 12, name: 'Dior', logo: DiorLogo },
];

const TopBrands = () => {
  return (
    <section className="py-24 bg-[#FAF7F2]">
      <Container>
        {/* Header */}
        <div className=" text-center  mb-20">
          
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a1305] px-4 tracking-tight">
            Top Brand Listed
          </h2>
         
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {brands.map((brand) => (
            <div 
              key={brand.id}
              className="group flex flex-col items-center justify-center p-12 transition-all duration-500 cursor-pointer
                         bg-transparent hover:bg-white 
                         hover:z-30 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] 
                         hover:scale-110 rounded-sm" 
            >
              
              <div className="w-20 h-16 mb-8 flex items-center justify-center relative">
                <Image 
                  src={brand.logo} 
                  alt={`${brand.name} logo`}
                  className="object-contain"
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Brand Name */}
              <p className="text-[17px] font-bold text-gray-500 group-hover:text-[#1a1305] transition-colors duration-300 tracking-tight">
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TopBrands;