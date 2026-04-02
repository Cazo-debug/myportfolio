"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function MiniPortfolio() {
  const images = [
    { src: "/wildcats.png", alt: "Wildcats Merch" },
    { src: "/sphinx.png", alt: "Sphinx Merch" },
    { src: "/eagles.png", alt: "Eagles Merch" },
    { src: "/orcas.png", alt: "Orcas Merch" },
  ];

  return (
    <div className="w-full mt-24 mb-16 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex items-center gap-4 border-t border-white/[0.05] pt-12">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-40 md:h-64 flex-1 rounded-xl overflow-hidden group bg-white/[0.02] border border-white/[0.05]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover grayscale-reveal" // applies standard B&W to color hover
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
