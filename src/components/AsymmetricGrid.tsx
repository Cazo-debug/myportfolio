"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface AsymmetricGridProps {
  images?: { src: string; alt: string; className?: string }[];
}

export default function AsymmetricGrid({ images }: AsymmetricGridProps) {
  // Dummy high-res placeholders if no images provided
  const items = images || [
    {
      src: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=800&q=80",
      alt: "Dominant image",
      className: "md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto",
    },
    {
      src: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
      alt: "Medium image 1",
      className: "md:col-span-1 md:row-span-1 aspect-square",
    },
    {
      src: "https://images.unsplash.com/photo-1618022325802-7e5e732d97a1?w=800&q=80",
      alt: "Medium image 2",
      className: "md:col-span-1 md:row-span-1 aspect-square",
    },
    {
      src: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?w=800&q=80",
      alt: "Accent small image",
      className: "md:col-span-2 md:row-span-1 aspect-[21/9] object-cover",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full auto-rows-[minmax(0,1fr)] relative"
    >
      {items.map((item, i) => (
        <motion.div
          key={i}
          variants={itemVariants}
          className={`relative overflow-hidden group rounded-xl ${item.className}`}
        >
          {/* using standard img for ease with external unsplash links */}
          <img
            src={item.src}
            alt={item.alt}
            className="w-full h-full object-cover grayscale-reveal"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
        </motion.div>
      ))}
    </motion.div>
  );
}
