"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import Container from '../../shared/container/Container';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const reviews = [
  {
    id: 1,
    name: "Ava Joshi",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    review: "The quality of the fabric exceeded my expectations. The fitting is perfect, and the delivery was incredibly fast. Highly recommended!",
    rating: 5
  },
  {
    id: 2,
    name: "Otis Bisnoy",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    review: "I love the minimalist design of their winter collection. It's rare to find such style and comfort at this price point.",
    rating: 5
  },
  {
    id: 3,
    name: "Sarah Khan",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    review: "Their traditional wear collection is stunning. The embroidery work is very detailed and premium. Definitely coming back for more!",
    rating: 5
  },
  {
    id: 4,
    name: "Rahat Ahmed",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
    review: "Great customer service and even better products. The sizes are accurate as per the chart. Very satisfied with my purchase.",
    rating: 5
  },
  {
    id: 5,
    name: "Maliha Zaman",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    review: "I ordered a luxury silk dress and it's even more beautiful in person. The packaging was also very elegant.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white testimonial-section">
      <Container>
        {/* Section Title */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="w-8 h-[2px] bg-[#1a1305]"></div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a1305] px-4 tracking-tight">
            Customer Review
          </h2>
          <div className="w-8 h-[2px] bg-[#1a1305]"></div>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            768: {
              slidesPerView: 2, 
            },
          }}
          className="mySwiper !pb-16"
        >
          {reviews.map((item) => (
            <SwiperSlide key={item.id}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-[#F5F5F5] p-8 md:p-10 rounded-[20px] flex flex-col md:flex-row items-center md:items-start gap-6 shadow-sm border border-gray-100 h-full"
              >
                {/* User Image */}
                <div className="relative w-24 h-32 shrink-0 overflow-hidden rounded-lg shadow-xl bg-white">
                  <Image 
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <h3 className="text-lg font-bold text-[#1a1305] mb-1">{item.name}</h3>
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} className="text-[#FFB800]" size={14} />
                    ))}
                  </div>
                  <p className="text-gray-500 text-[14px] leading-relaxed">
                    "{item.review}"
                  </p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>{`
          .testimonial-section .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            background: #d1d5db !important;
            opacity: 1;
            transition: all 0.3s ease;
          }
          .testimonial-section .swiper-pagination-bullet-active {
            width: 24px !important;
            border-radius: 10px;
            background: #1a1305 !important;
          }
          .testimonial-section .swiper-pagination {
            bottom: 0 !important;
          }
        `}</style>
      </Container>
    </section>
  );
};

export default Testimonials;