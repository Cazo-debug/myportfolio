"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full px-6 py-8 border-t border-white/[0.05] bg-[#050505]">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left: Logo/Name */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/cazo_logo.png"
              alt="Cazo Logo"
              width={40}
              height={32}
              className="object-contain opacity-70 hover:opacity-100 transition-opacity"
            />
          </Link>
        </div>

        {/* Center: Copyright */}
        <div className="text-white/30 text-xs tracking-widest uppercase">
          © 2025 — All Rights Reserved
        </div>

        {/* Right: Back to top */}
        <button 
          onClick={scrollToTop}
          className="text-white/40 hover:text-[#00D6FF] text-sm font-medium transition-colors flex items-center group"
        >
          Back to top 
          <span className="ml-2 group-hover:-translate-y-1 transition-transform">↑</span>
        </button>

      </div>
    </footer>
  );
}
