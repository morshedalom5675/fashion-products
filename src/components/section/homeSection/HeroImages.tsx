"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const HeroImages = () => {
  const fashionItems = [
    {
      id: 1,
      img: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg",
      color: "bg-[#d67b8a]",
      mt: "mt-16",
    },
    {
      id: 2,
      img: "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg",
      color: "bg-[#163f35]",
      mt: "mt-32",
    },
    {
      id: 3,
      img: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg",
      color: "bg-[#e2a326]",
      mt: "mt-52",
    },
    {
      id: 4,
      img: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg",
      color: "bg-[#c68681]",
      mt: "mt-24",
    },
    {
      id: 5,
      img: "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg",
      color: "bg-[#e6ccb2]",
      mt: "mt-0",
      hasBadge: true,
    },
    {
      id: 6,
      img: "https://images.pexels.com/photos/1549200/pexels-photo-1549200.jpeg",
      color: "bg-[#7db6c1]",
      mt: "mt-16",
    },
    {
      id: 7,
      img: "https://images.pexels.com/photos/157675/fashion-men-s-individuality-black-and-white-157675.jpeg",
      color: "bg-[#adb5bd]",
      mt: "mt-32",
    },
    {
      id: 8,
      img: "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg",
      color: "bg-[#f8f9fa]",
      mt: "mt-52",
    },
    {
      id: 9,
      img: "https://images.pexels.com/photos/1926768/pexels-photo-1926768.jpeg",
      color: "bg-[#d4a373]",
      mt: "mt-24",
    },
    {
      id: 10,
      img: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg",
      color: "bg-[#ccd5ae]",
      mt: "mt-0",
    },
  ];

  const allItems = [...fashionItems, ...fashionItems];

  return (
    <div className="relative w-full mt-10 pb-24 overflow-hidden">
      {/* Side Overlays */}
      <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-[#FAF7F2] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-[#FAF7F2] to-transparent z-10 pointer-events-none"></div>

      <motion.div
        className="flex gap-4 lg:gap-6 px-4 w-max items-start"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {allItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className={`relative flex-shrink-0 ${item.mt}`}
          >
            {item.hasBadge && (
              <div className="absolute -top-12 md:-top-16 left-1/2 -translate-x-1/2 w-14 h-14 md:w-20 md:h-20 z-20">
                <svg
                  viewBox="0 0 100 100"
                  className="text-[#e6ccb2] fill-current opacity-60 drop-shadow-md"
                >
                  <path d="M50 5 L62 35 L95 35 L68 55 L78 85 L50 65 L22 85 L32 55 L5 35 L38 35 Z" />
                </svg>
              </div>
            )}

            <motion.div
              className="relative w-28 md:w-44 lg:w-56 h-[200px] md:h-[340px] lg:h-[380px] rounded-t-full overflow-hidden border border-black/5 shadow-sm"
              style={{
                backgroundColor: item.color
                  .replace("bg-[", "")
                  .replace("]", ""),
              }}
              whileHover={{ scale: 1.02 }}
            >
              <Image
                src={item.img}
                alt="Fashion Item"
                fill
                sizes="(max-width: 768px) 112px, (max-width: 1024px) 176px, 224px"
                className="object-cover mix-blend-multiply opacity-90 transition-opacity duration-300"
                draggable="false"
                priority={index < 5}
              />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroImages;
