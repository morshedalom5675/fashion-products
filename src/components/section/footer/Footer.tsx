"use client";

import Link from 'next/link';
import Container from '../../shared/container/Container';
import { 
  FiFacebook, 
  FiInstagram, 
  FiTwitter, 
  FiMail, 
  FiPhone, 
  FiMapPin 
} from "react-icons/fi"; 
import Logo from '../../shared/logo/Logo'; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF7F2] text-[#1a1305] pt-20 pb-10 border-t border-gray-200">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Logo /> 
            <p className="text-gray-600 text-[15px] leading-relaxed max-w-xs">
              Experience fashion like never before. Our curated collections bring quality and elegance to your daily wardrobe.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2.5 bg-white rounded-full hover:bg-[#1a1305] hover:text-white transition-all duration-300 shadow-sm border border-gray-100">
                <FiFacebook size={18} />
              </Link>
              <Link href="#" className="p-2.5 bg-white rounded-full hover:bg-[#1a1305] hover:text-white transition-all duration-300 shadow-sm border border-gray-100">
                <FiInstagram size={18} />
              </Link>
              <Link href="#" className="p-2.5 bg-white rounded-full hover:bg-[#1a1305] hover:text-white transition-all duration-300 shadow-sm border border-gray-100">
                <FiTwitter size={18} />
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-tight">Collections</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><Link href="#" className="hover:text-black transition-colors">Men's Wear</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Women's Fashion</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Kids Collection</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Seasonal Trends</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-tight">Customer Care</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><Link href="#" className="hover:text-black transition-colors">Track Your Order</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-tight">Contact Us</h4>
            <ul className="space-y-5 text-gray-600 text-sm">
              <li className="flex items-start gap-3">
                <FiMapPin size={20} className="shrink-0 text-[#1a1305]" />
                <span>Level 4, Fashion Plaza, Banani, Dhaka</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone size={18} className="shrink-0 text-[#1a1305]" />
                <span>+880 1234 567 890</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail size={18} className="shrink-0 text-[#1a1305]" />
                <span>info@DenDrip.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:row justify-between items-center gap-4 text-gray-500 text-[13px]">
          <p>© {currentYear} DenDrip. Built with passion for style.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-black transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-black transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;