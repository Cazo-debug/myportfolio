"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import PricingCard from "@/components/PricingCard";

const APPAREL_PLANS = [
  {
    title: "Basic Concept",
    price: "₱2,500",
    timeframe: "3-5 Business Days",
    revisions: "2 Rounds Included",
    deliveryFormat: "PNG, JPG, PDF Vectors",
    features: [
      "1 Initial Concept Design",
      "Front & Back Mockups",
      "Print-ready Source Files",
      "Standard Color Variations",
    ],
    tools: ["Illustrator", "Photoshop"],
    isFeatured: false,
  },
  {
    title: "Premium Apparel",
    price: "₱5,000",
    timeframe: "5-7 Business Days",
    revisions: "Unlimited Revisions",
    deliveryFormat: "All Formats + Tech Pack",
    features: [
      "Up to 3 Initial Concepts",
      "Detailed Tech Pack for Manufacturers",
      "High-Res 3D Render Mockups",
      "Full Pattern Design Layout",
      "Priority Email Support",
    ],
    tools: ["Illustrator", "Photoshop", "Clo3D"],
    isFeatured: true,
    badge: "Most Popular",
  },
];

const BRANDING_PLANS = [
  {
    title: "Logo Design",
    price: "₱3,500",
    timeframe: "5-7 Business Days",
    revisions: "3 Rounds Included",
    deliveryFormat: "Vector Assets (Ai, EPS, SVG)",
    features: [
      "2 Logo Concepts",
      "Primary & Secondary Lockups",
      "Color Palette Definition",
      "Basic Typography Selection",
    ],
    tools: ["Illustrator", "Figma"],
    isFeatured: false,
  },
  {
    title: "Full Brand Identity",
    price: "₱12,000+",
    timeframe: "2-3 Weeks",
    revisions: "Unlimited Revisions",
    deliveryFormat: "Brand Guidelines PDF + All Assets",
    features: [
      "Comprehensive Logo Suite",
      "Extensive Brand Guidelines Document",
      "Business Card & Letterhead Design",
      "Social Media Kit (Templates)",
      "Strategic Brand Positioning Call",
    ],
    tools: ["Illustrator", "Photoshop", "Figma"],
    isFeatured: true,
    badge: "Best Value",
  },
  {
    title: "Print Materials",
    price: "₱1,500",
    timeframe: "2-3 Business Days",
    revisions: "1 Round Included",
    deliveryFormat: "Print-ready PDF",
    features: [
      "Flyers / Posters / Banners",
      "Custom Typography & Layout",
      "Pre-press Bleed Setup",
    ],
    tools: ["InDesign", "Illustrator"],
    isFeatured: false,
  },
];

const VIDEO_PLANS = [
  {
    title: "Short-form Content",
    price: "₱2,000",
    timeframe: "1-2 Business Days",
    revisions: "1 Round Included",
    deliveryFormat: "1080p MP4 (9:16)",
    features: [
      "TikTok / Reels / Shorts Editing",
      "Dynamic Captions & Titles",
      "Trending Audio Sync",
      "Basic Color Correction",
    ],
    tools: ["Premiere Pro", "After Effects"],
    isFeatured: false,
  },
  {
    title: "Full Production",
    price: "₱15,000+",
    timeframe: "2-4 Weeks",
    revisions: "3 Rounds Included",
    deliveryFormat: "4K MP4 / ProRes",
    features: [
      "Campaign/Editorial Video",
      "Advanced Color Grading",
      "Sound Design & Mixing",
      "Custom Motion Graphics",
      "Multi-cam Sequence Editing",
    ],
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    isFeatured: true,
    badge: "Cinema Quality",
  },
];

const WEB_PLANS = [
  {
    title: "Landing Page",
    price: "₱8,000",
    timeframe: "1-2 Weeks",
    revisions: "2 Rounds Included",
    deliveryFormat: "Live URL + Codebase",
    features: [
      "Single Page Scrolling Site",
      "Mobile Responsive Design",
      "Basic SEO Optimization",
      "Contact Form Integration",
    ],
    tools: ["Figma", "Next.js", "TailwindCSS"],
    isFeatured: false,
  },
  {
    title: "Full Website",
    price: "₱25,000+",
    timeframe: "3-5 Weeks",
    revisions: "3 Rounds Included",
    deliveryFormat: "Live URL + CMS Access",
    features: [
      "Up to 5 Custom Pages",
      "CMS Setup (Sanity / Contentful)",
      "Advanced Scroll Animations",
      "Performance / Speed Optimization",
      "Domain & Hosting Setup",
    ],
    tools: ["Figma", "Next.js", "Framer Motion"],
    isFeatured: true,
    badge: "Recommended",
  },
  {
    title: "Custom Web App",
    price: "₱50,000+",
    timeframe: "6+ Weeks",
    revisions: "Ongoing Support",
    deliveryFormat: "Full Repository Access",
    features: [
      "Complex Custom Logic",
      "Database & Authentication",
      "E-commerce Integrations",
      "Custom APIs",
    ],
    tools: ["React", "Node.js", "PostgreSQL", "Next.js"],
    isFeatured: false,
  },
];

export default function ServicesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white/90 selection:bg-[#00D6FF]/30 selection:text-white pb-32">
      <NavBar />
      
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto w-full text-center">
        <motion.div initial="hidden" animate="visible" variants={textVariants}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-6">
            Services <span className="text-white/40">& Pricing</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Transparent pricing for premium creative deliverables. Choose a specialized package or customize your own hybrid solution.
          </p>
        </motion.div>
      </section>

      {/* REUSABLE SECTION COMPONENT INLINE */}
      <div className="space-y-40">
        
        {/* SECTION 1: APPAREL DESIGN */}
        <section className="px-6 max-w-7xl mx-auto w-full border-t border-white/5 pt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={textVariants} className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white/90">01. Apparel Design</h2>
            <p className="text-white/40 text-lg">Custom merchandise, teamwear, and streetwear blueprints.</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPAREL_PLANS.map((plan, idx) => (
              <PricingCard key={idx} {...plan} />
            ))}
          </motion.div>
          <div className="mt-12 text-center border border-white/10 rounded-2xl p-8 bg-white/[0.01]">
            <p className="text-white/50 mb-4">Need something uniquely tailored for a massive event?</p>
            <Link href="#" className="font-semibold text-white hover:text-[#00D6FF] transition-colors border-b border-transparent hover:border-[#00D6FF] pb-1">Let&apos;s discuss a Custom Package →</Link>
          </div>
        </section>

        {/* SECTION 2: BRANDING */}
        <section className="px-6 max-w-7xl mx-auto w-full border-t border-white/5 pt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={textVariants} className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white/90">02. Branding & Identity</h2>
            <p className="text-white/40 text-lg">Establishing a commanding presence through meticulous visual systems.</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRANDING_PLANS.map((plan, idx) => (
              <PricingCard key={idx} {...plan} />
            ))}
          </motion.div>
          <div className="mt-12 text-center border border-white/10 rounded-2xl p-8 bg-white/[0.01]">
            <p className="text-white/50 mb-4">Extensive brand launch with multiple collateral needs?</p>
            <Link href="#" className="font-semibold text-white hover:text-[#00D6FF] transition-colors border-b border-transparent hover:border-[#00D6FF] pb-1">Get a Tailored Quote →</Link>
          </div>
        </section>

        {/* SECTION 3: VIDEO & MULTIMEDIA */}
        <section className="px-6 max-w-7xl mx-auto w-full border-t border-white/5 pt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={textVariants} className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white/90">03. Video & Motion</h2>
            <p className="text-white/40 text-lg">Cinematic storytelling and scroll-stopping short-form edits.</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEO_PLANS.map((plan, idx) => (
              <PricingCard key={idx} {...plan} />
            ))}
          </motion.div>
          <div className="mt-12 text-center border border-white/10 rounded-2xl p-8 bg-white/[0.01]">
            <p className="text-white/50 mb-4">Requiring an ongoing monthly editing retainer?</p>
            <Link href="#" className="font-semibold text-white hover:text-[#00D6FF] transition-colors border-b border-transparent hover:border-[#00D6FF] pb-1">Explore Retainer Contracts →</Link>
          </div>
        </section>

        {/* SECTION 4: WEB DEVELOPMENT */}
        <section className="px-6 max-w-7xl mx-auto w-full border-t border-white/5 pt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={textVariants} className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white/90">04. Web Development</h2>
            <p className="text-white/40 text-lg">Performant, modern, and interactive digital experiences.</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_PLANS.map((plan, idx) => (
              <PricingCard key={idx} {...plan} />
            ))}
          </motion.div>
          <div className="mt-12 text-center border border-white/10 rounded-2xl p-8 bg-white/[0.01]">
            <p className="text-white/50 mb-4">Have complex requirements or need a scalable application infrastructure?</p>
            <Link href="#" className="font-semibold text-white hover:text-[#00D6FF] transition-colors border-b border-transparent hover:border-[#00D6FF] pb-1">Schedule a Technical Call →</Link>
          </div>
        </section>

      </div>
    </main>
  );
}
