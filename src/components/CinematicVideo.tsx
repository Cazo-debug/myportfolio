"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";

interface CinematicVideoProps {
  videos?: { id: string; title: string; thumbnailUrl: string }[];
}

export default function CinematicVideo({ videos }: CinematicVideoProps) {
  // Placeholder videos
  const items = videos || [
    {
      id: "v1",
      title: "Summer Collection '26",
      thumbnailUrl: "https://images.unsplash.com/photo-1550344078-430ccea44b20?w=800&q=80",
    },
    {
      id: "v2",
      title: "Behind the Scenes",
      thumbnailUrl: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800&q=80",
    },
    {
      id: "v3",
      title: "Editorial Campaign",
      thumbnailUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
    >
      {items.map((item) => (
        <motion.div
          key={item.id}
          variants={itemVariants}
          className="group relative aspect-video bg-[#111] rounded-xl overflow-hidden cursor-pointer"
        >
          {/* Thumbnail */}
          <div className="absolute inset-0 grayscale-reveal">
            <Image
              src={item.thumbnailUrl}
              alt={item.title}
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
            />
          </div>

          {/* Overlay / Play Button */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/10 transition-colors duration-500">
            <div className="w-16 h-16 rounded-full border border-white/30 backdrop-blur-sm flex items-center justify-center text-white/70 group-hover:text-white group-hover:scale-110 group-hover:border-white/80 transition-all duration-500 shadow-[0_0_0_rgba(0,214,255,0)] group-hover:shadow-[0_0_20px_rgba(0,214,255,0.4)]">
              <Play className="w-6 h-6 ml-1" fill="currentColor" />
            </div>
          </div>

          {/* Title */}
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-white/90 text-lg font-medium tracking-tight transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
              {item.title}
            </h3>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
