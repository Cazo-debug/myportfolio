"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

export interface PricingCardProps {
  title: string;
  price: string;
  timeframe: string;
  revisions: string;
  deliveryFormat: string;
  features: string[];
  tools: string[];
  isFeatured?: boolean;
  badge?: string;
  ctaText?: string;
}

export default function PricingCard({
  title,
  price,
  timeframe,
  revisions,
  deliveryFormat,
  features,
  tools,
  isFeatured = false,
  badge,
  ctaText = "Start a Project",
}: PricingCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
        },
      }}
      whileHover={{ y: -4 }}
      className={`relative flex flex-col p-8 rounded-2xl backdrop-blur-md transition-all duration-500 overflow-hidden group h-full
        ${
          isFeatured
            ? "bg-white/[0.04] border border-[#00D6FF]/30 shadow-[0_0_40px_rgba(0,214,255,0.05)] hover:shadow-[0_0_50px_rgba(0,214,255,0.1)] hover:border-[#00D6FF]/60"
            : "bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.03]"
        }
      `}
    >
      {/* Optional Featured Glow Overlay */}
      {isFeatured && (
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-[#00D6FF] rounded-full blur-[100px] opacity-20 pointer-events-none" />
      )}

      {/* Badge */}
      {badge && (
        <div className="absolute top-0 right-6 translate-y-[-50%]">
          <span className="bg-[#00D6FF] text-charcoal text-xs font-bold tracking-wider uppercase py-1 px-3 rounded-full shadow-[0_0_15px_rgba(0,214,255,0.4)]">
            {badge}
          </span>
        </div>
      )}

      {/* Header section */}
      <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4">{title}</h3>
      <div className="flex items-baseline gap-2 mb-6">
        <span className="text-4xl md:text-5xl font-bold tracking-tighter text-white">{price}</span>
        <span className="text-white/40 text-sm font-medium">/ project</span>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-center text-sm text-white/60">
          <span className="tracking-wide uppercase text-xs font-semibold text-white/40 w-28">Turnaround:</span>
          <span>{timeframe}</span>
        </div>
        <div className="flex items-center text-sm text-white/60">
          <span className="tracking-wide uppercase text-xs font-semibold text-white/40 w-28">Revisions:</span>
          <span>{revisions}</span>
        </div>
        <div className="flex items-center text-sm text-white/60">
          <span className="tracking-wide uppercase text-xs font-semibold text-white/40 w-28">Delivery:</span>
          <span>{deliveryFormat}</span>
        </div>
      </div>

      {/* Checklist */}
      <div className="flex-1">
        <h4 className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-4 border-b border-white/[0.05] pb-2">
          Inclusions
        </h4>
        <ul className="space-y-3 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start text-white/70 text-sm">
              <Check className="w-4 h-4 mr-3 mt-0.5 text-white/40 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tools Stack */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {tools.map((tool, i) => (
            <span
              key={i}
              className="text-[10px] uppercase tracking-widest font-medium text-white/50 bg-white/[0.02] border border-white/[0.05] py-1 px-2.5 rounded-md"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <Link
        href="#"
        className={`w-full py-4 rounded-xl flex items-center justify-center font-semibold transition-all duration-500
          ${
            isFeatured
              ? "bg-[#00D6FF]/10 text-[#00D6FF] border border-[#00D6FF]/30 hover:bg-[#00D6FF] hover:text-[#050505] hover:shadow-[0_0_20px_rgba(0,214,255,0.4)]"
              : "bg-transparent text-white/80 border border-white/20 hover:bg-white hover:text-[#050505]"
          }
        `}
      >
        {ctaText}
      </Link>
      
      {/* Small print */}
      <div className="text-center mt-4">
        <span className="text-[10px] text-white/30 uppercase tracking-wider">
          *Rush fee available upon request 
        </span>
      </div>
    </motion.div>
  );
}
