"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';
import Lottie from 'lottie-react';
import Container from '../../shared/container/Container';
import faqAnimation from "../../../assets/animation/faq-animation.json"; 

const faqData = [
  {
    question: "How long does shipping take?",
    answer: "Typically, orders are processed within 24 hours and delivered within 3-5 business days across Bangladesh."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 7-day hassle-free return policy. The item must be unused and in its original packaging with tags."
  },
  {
    question: "Do you offer cash on delivery?",
    answer: "Yes! We provide cash on delivery nationwide to ensure a secure shopping experience for our customers."
  },
  {
    question: "How do I track my order?",
    answer: "Once your order is shipped, you will receive an SMS with a tracking ID and a link to track your package in real-time."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#FAF7F2]">
      <Container>
        {/* Centered Headline Section */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1305] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500">
            Everything you need to know about our products and services.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          
          {/* Left Side: Lottie Animation (Increased Width) */}
          <div className="w-full lg:w-[55%] flex justify-center">
            <div className="w-full max-w-[600px]">
              <Lottie 
                animationData={faqAnimation} 
                loop={true} 
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Right Side: Accordion FAQ (Slightly narrower to balance) */}
          <div className="w-full lg:w-[45%]">
            <div className="space-y-2">
              {faqData.map((item, index) => (
                <div 
                  key={index} 
                  className={`border-b border-gray-200 transition-all duration-300 ${activeIndex === index ? 'bg-white/50 px-4 rounded-lg' : 'pb-2'}`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center py-5 text-left group"
                  >
                    <span className={`text-[16px] md:text-[17px] font-semibold transition-colors ${activeIndex === index ? 'text-[#1a1305]' : 'text-gray-700 group-hover:text-black'}`}>
                      {item.question}
                    </span>
                    <span className="shrink-0 ml-4 p-1 bg-white rounded-full shadow-sm">
                      {activeIndex === index ? <FiMinus size={18} /> : <FiPlus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-gray-500 text-[15px] leading-relaxed pb-5">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default FAQ;