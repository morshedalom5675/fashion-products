"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  User,
  ShoppingCart,
  Heart,
  Search,
  ArrowRight,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/src/components/ui/sheet";
import Container from "../../shared/container/Container";
import Logo from "../../shared/logo/Logo";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Sale", href: "/sale" },
    { name: "Shop", href: "/shop" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-[#FAF7F2] py-5"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between px-4 md:px-6 w-full">
          {/* Logo Section */}
          
            <Logo/>
          

          {/* Desktop Navigation - Text size increased */}
          <div className="hidden md:flex items-center gap-9">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[17px] font-extrabold text-gray-700 hover:text-black transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Action Icons Section */}
          <div className="flex items-center gap-3">
            {/* Desktop: Capsule Action Icons - Icon size reduced */}
            <div className="hidden md:flex items-center bg-white border border-gray-200 rounded-full px-3 py-1 gap-1 shadow-sm">
              <button className="p-2 hover:text-black text-gray-500 transition-colors">
                <Search className="w-4.5 h-4.5" />
              </button>
              <div className="w-[1px] h-3.5 bg-gray-200 mx-0.5"></div>
              <button className="p-2 hover:text-red-500 text-gray-500 transition-colors">
                <Heart className="w-4.5 h-4.5" />
              </button>
              <div className="w-[1px] h-3.5 bg-gray-200 mx-0.5"></div>
              <button className="p-2 hover:text-black text-gray-500 transition-colors">
                <ShoppingCart className="w-4.5 h-4.5" />
              </button>
              <div className="w-[1px] h-3.5 bg-gray-200 mx-0.5"></div>
              <button className="p-2 hover:text-black text-gray-500 transition-colors">
                <User className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Mobile View */}
            <div className="flex md:hidden items-center gap-2">
              <button className="p-2 text-gray-800 active:scale-90 transition-all">
                <Search className="w-5 h-5" />
              </button>

              <Sheet>
                <SheetTrigger asChild>
                  <button className="p-2 bg-black text-white rounded-full active:scale-90 transition-all">
                    <Menu className="w-5 h-5" />
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="bg-white border-l-0 w-[85%] sm:w-[380px] p-0 flex flex-col"
                >
                  <div className="p-8 border-b flex items-center gap-3">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">B</span>
                    </div>
                    <span className="text-xl font-bold uppercase tracking-widest">
                      bespoke
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 p-6 overflow-y-auto">
                    {menuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xl font-bold py-4 border-b border-gray-50 flex justify-between items-center group"
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-2">
                          {item.name}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-300" />
                      </Link>
                    ))}
                  </div>

                  {/* Sidebar Footer - Compact Icons */}
                  <div className="mt-auto p-8 bg-gray-50/80 border-t flex flex-col gap-8">
                    <div className="flex justify-around items-center">
                      <button className="flex flex-col items-center gap-2">
                        <div className="p-2.5 bg-white rounded-full shadow-sm">
                          <User className="w-4.5 h-4.5" />
                        </div>
                        <span className="text-[9px] font-bold uppercase text-gray-500 tracking-tighter">
                          Account
                        </span>
                      </button>
                      <button className="flex flex-col items-center gap-2">
                        <div className="p-2.5 bg-white rounded-full shadow-sm">
                          <Heart className="w-4.5 h-4.5 text-red-400" />
                        </div>
                        <span className="text-[9px] font-bold uppercase text-gray-500 tracking-tighter">
                          Wishlist
                        </span>
                      </button>
                      <button className="flex flex-col items-center gap-2">
                        <div className="p-2.5 bg-white rounded-full shadow-sm">
                          <ShoppingCart className="w-4.5 h-4.5" />
                        </div>
                        <span className="text-[9px] font-bold uppercase text-gray-500 tracking-tighter">
                          My Cart
                        </span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <button className="py-3 text-[11px] font-bold border border-black rounded-lg uppercase tracking-widest active:scale-95 transition-all">
                        Login
                      </button>
                      <button className="py-3 text-[11px] font-bold bg-black text-white rounded-lg uppercase tracking-widest shadow-lg active:scale-95 transition-all">
                        Join Us
                      </button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
};

export default Navbar;
