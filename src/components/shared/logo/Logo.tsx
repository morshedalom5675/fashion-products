'use client'
import Image from "next/image";
import Link from "next/link";
import logo from "@/src/app/assets/logo/logo.png";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <Image src={logo} alt="Logo" width={50} height={32} />
      <span className="text-2xl font-black tracking-tight text-[#1a1305]">
        bespoke
      </span>{" "}
    </Link>
  );
};

export default Logo;
