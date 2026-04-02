/* eslint-disable */
"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import CanvasHero from "@/components/CanvasHero";
import CircularGallery from "@/components/CircularGallery";
import ProfileCard from "@/components/ProfileCard";

// Inline BlurText Animator as requested
const BlurText = ({
  text,
  delay = 0,
  className = '',
  animateBy = 'words',
  direction = 'top',
  stepDuration = 0.1
}: any) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  return (
    <div className={className}>
      {elements.map((el: string, i: number) => (
        <motion.span
          key={i}
          initial={{ filter: 'blur(10px)', opacity: 0, y: direction === 'top' ? -20 : 20 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: delay + i * stepDuration, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "0px 0px -50px 0px" }}
          style={{ display: 'inline-block', marginRight: animateBy === 'words' ? '0.25em' : '0' }}
        >
          {el === " " ? "\u00A0" : el}
        </motion.span>
      ))}
    </div>
  );
};

export default function Home() {
  // === HERO CANVAS SECTION SCOPE ===
  const canvasSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: canvasProgressRaw } = useScroll({
    target: canvasSectionRef,
    offset: ["start start", "end end"]
  });

  const canvasProgress = useSpring(canvasProgressRaw, {
    stiffness: 120, damping: 30, restDelta: 0.001
  });

  const heroOpacity = useTransform(canvasProgressRaw, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const heroScale = useTransform(canvasProgress, [0, 1], [1, 1.05]);

  // === REST OF THE CONTENT SCOPE ===
  const contentSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: contentProgressRaw } = useScroll({
    target: contentSectionRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(contentProgressRaw, {
    stiffness: 100, damping: 30, restDelta: 0.001
  });

  // Section A: Text Reveal [0, 0.1, 0.2, 0.25]
  const textRevealOpacity = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const textRevealY = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [100, 0, 0, -100]);
  const textRevealBlur = useTransform(smoothProgress, [0, 0.1], ["blur(20px)", "blur(0px)"]);

  // Section B: Circular Gallery [0.2, 0.3, 0.5, 0.65]
  const galleryOpacity = useTransform(smoothProgress, [0.2, 0.3, 0.5, 0.65], [0, 1, 1, 0]);
  const galleryY = useTransform(smoothProgress, [0.2, 0.3, 0.5, 0.65], [100, 0, 0, -100]);

  // Section C: Designer Feature [0.55, 0.65, 0.8, 0.9]
  const designerOpacity = useTransform(smoothProgress, [0.55, 0.65, 0.8, 0.9], [0, 1, 1, 0]);
  const designerY = useTransform(smoothProgress, [0.55, 0.65, 0.8, 0.9], [100, 0, 0, -100]);
  const designerX = useTransform(smoothProgress, [0.55, 0.65], [100, 0]);

  // Section D: Final CTA [0.8, 0.9]
  const ctaOpacity = useTransform(smoothProgress, [0.8, 0.9], [0, 1]);
  const ctaY = useTransform(smoothProgress, [0.8, 0.9], [50, 0]);

  return (
    <main className="relative bg-black">
      <NavBar />

      {/* ================= HERO CANVAS SECTION (350vh) ================= */}
      <div ref={canvasSectionRef} className="h-[350vh] relative">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black px-4 md:px-8 lg:px-16 py-0">
          <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0 w-full h-full transform origin-center">
            <CanvasHero progress={canvasProgress} />
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent pointer-events-none z-10" />
        </div>
      </div>

      {/* ================= CONTENT SCROLL (400vh) ================= */}
      <div ref={contentSectionRef} className="h-[400vh] relative z-20 layout-content-wrapper">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black pointer-events-none">

          {/* ================= SECTION A: TEXT REVEAL ================= */}
          <motion.div
            style={{ opacity: textRevealOpacity, y: textRevealY, filter: textRevealBlur }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto px-4 md:px-8 lg:px-16 py-0"
          >
            <h2 className="text-white/50 text-xl md:text-2xl font-medium tracking-tight mb-8">Need design for</h2>
            <div className="flex flex-col text-center space-y-4 text-5xl md:text-7xl font-bold tracking-tighter text-white/90">
              <span className="hover:text-cyan-accent transition-colors">Events Merch</span>
              <span className="hover:text-cyan-accent transition-colors">Video Editing</span>
              <span className="hover:text-cyan-accent transition-colors">Graphic Design</span>
            </div>
          </motion.div>

          {/* ================= SECTION B: CIRCULAR GALLERY ================= */}
          <motion.div
            style={{ opacity: galleryOpacity, y: galleryY }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto px-4 md:px-8 lg:px-16 py-0 max-w-7xl mx-auto w-full"
          >
            <div className="text-center mb-8">
              <BlurText
                text="Palaro Merch Branding"
                stepDuration={0.08}
                className="text-4xl md:text-5xl font-bold tracking-tighter text-white/90 mb-2"
              />
              <motion.p
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                className="text-white/30 uppercase tracking-[0.2em] text-sm font-medium uppercase"
              >
                Not for Sale
              </motion.p>
            </div>

            <div className="w-full relative" style={{ height: '480px' }}>
              <CircularGallery
                bend={1}
                textColor="#ffffff"
                borderRadius={0.05}
                scrollSpeed={2}
                scrollEase={0.05}
              />
            </div>
          </motion.div>

          {/* ================= SECTION C: DESIGNER FEATURE ================= */}
          <motion.div
            style={{ opacity: designerOpacity, y: designerY }}
            className="absolute inset-0 flex items-center justify-center pointer-events-auto max-w-6xl mx-auto w-full px-4 md:px-8 lg:px-16 py-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold text-white/90 tracking-tighter">
                  Designed with <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">purpose.</span>
                </h2>
                <div className="space-y-4 text-white/50 text-lg leading-relaxed max-w-md">
                  <p>Custom apparel crafted for identity, performance, and style.</p>
                  <p>Every piece is built to represent teams, events, and brands with precision.</p>
                </div>
              </div>

              {/* Profile Card Column */}
              <motion.div style={{ x: designerX }} className="w-full h-full flex items-center justify-center relative aspect-[4/5] max-h-[600px]">
                <ProfileCard
                  name="Carlos Fidel Castro"
                  title="BS Information Technology"
                  handle="cazo_cf"
                  status="Available for Work"
                  contactText="Contact Me"
                  avatarUrl="/cazo_cover.png"
                  showUserInfo={true}
                  enableTilt={true}
                  behindGlowColor="rgba(0, 214, 255, 0.45)"
                  iconUrl="/assets/iconpattern.png"
                  behindGlowEnabled={true}
                  innerGradient="linear-gradient(145deg,#00D6FF18 0%,#ffffff08 100%)"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* ================= SECTION D: FINAL CTA ================= */}
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto text-center px-4 md:px-8 lg:px-16 py-0"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white/90 tracking-tighter mb-4">Wear your identity.</h2>
            <p className="text-white/50 text-xl mb-12 tracking-tight">Custom apparel for events, teams, and brands.</p>

            <div className="flex items-center justify-center gap-6">
              <button className="px-8 py-4 bg-white text-charcoal rounded-full font-semibold border border-transparent hover:bg-transparent hover:text-white hover:border-white/50 transition-all duration-500 hover:shadow-[0_0_20px_rgba(0,214,255,0.2)]">
                Start a Design
              </button>
              <Link href="/designs" className="px-8 py-4 bg-transparent text-white/70 rounded-full font-semibold border border-white/20 hover:text-white hover:border-white/60 transition-all duration-500">
                View Designs
              </Link>
            </div>
            <p className="mt-8 text-white/30 text-sm tracking-widest uppercase">Built for expression, crafted for impact.</p>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
