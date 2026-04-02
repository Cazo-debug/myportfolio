"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CircularGallery from "@/components/CircularGallery";
import AsymmetricGrid from "@/components/AsymmetricGrid";
import CinematicVideo from "@/components/CinematicVideo";
import TiltedCard from "@/components/TiltedCard";
import NavBar from "@/components/NavBar";

export default function DesignsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white/90 selection:bg-[#00D6FF]/30 selection:text-white">
      <NavBar />
      
      {/* SECTION 1: CIRCULAR GALLERY HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 z-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-4">
            Our Work.
          </h1>
          <p className="text-white/40 uppercase tracking-[0.2em] text-sm font-medium">
            Discover the Portfolio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="w-full relative"
          style={{ height: "600px" }}
        >
          {/* We reuse the CircularGallery, it will soon have the updated shader for center-focus color */}
          <CircularGallery
            bend={1}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </motion.div>
      </section>

      {/* SECTION 2: ASYMMETRIC GRID */}
      <section className="relative py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Editorial Spreads
          </h2>
          <p className="text-white/50 text-lg max-w-md">
            A curated selection of our finest apparel photography, breaking boundaries in composition.
          </p>
        </div>
        <AsymmetricGrid />
      </section>

      {/* SECTION 3: CINEMATIC VIDEO */}
      <section className="relative py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Motion & Campaigns
            </h2>
            <p className="text-white/50 text-lg max-w-md">
              Cinematic sequences capturing the energy and movement of the Cazo lifestyle.
            </p>
          </div>
          <Link href="#" className="mt-6 md:mt-0 text-white/40 hover:text-white transition-colors flex items-center group">
            <span className="uppercase tracking-[0.1em] text-sm font-semibold mr-2 border-b border-transparent group-hover:border-white transition-all duration-300">
              View All Series
            </span>
          </Link>
        </div>
        <CinematicVideo />
      </section>

      {/* SECTION 4: WEBSITE SHOWCASE */}
      <section className="relative py-32 px-6 max-w-7xl mx-auto w-full mb-20">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Latest Digital Experiences
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Interactive web design highlights from our recent collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-center place-items-center">
          {/* Tilted Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <TiltedCard
              imageSrc="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
              altText="Web Project 1"
              captionText="E-Commerce Redesign"
              containerHeight="400px"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={true}
              className="grayscale-reveal"
            />
          </motion.div>

          {/* Tilted Card 2 (Offset slightly) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true, margin: "-100px" }}
            className="md:mt-16"
          >
            <TiltedCard
              imageSrc="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
              altText="Web Project 2"
              captionText="Brand Identity Dashboard"
              containerHeight="400px"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={14}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={true}
              className="grayscale-reveal"
            />
          </motion.div>

          {/* Tilted Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true, margin: "-100px" }}
            className="md:-mt-10"
          >
            <TiltedCard
              imageSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
              altText="Web Project 3"
              captionText="Data Visualizer App"
              containerHeight="400px"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={true}
              className="grayscale-reveal"
            />
          </motion.div>
        </div>
      </section>
      
    </main>
  );
}
