"use client";

import { motion } from "framer-motion";

import NavBar from "@/components/NavBar";
import FAQ from "@/components/FAQ";
import MiniPortfolio from "@/components/MiniPortfolio";
import Footer from "@/components/Footer";
import { Mail } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white/90 selection:bg-[#00D6FF]/30 selection:text-white flex flex-col">
      <NavBar />
      
      <div className="flex-1 flex flex-col pt-32 pb-8">
        <motion.div 
          className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          
          {/* LEFT SIDE: Identity & Reach */}
          <motion.div variants={itemVariants} className="flex flex-col">
            
            {/* Availability Badge */}
            <div className="mb-6 flex">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-green-400">
                  Currently Accepting Projects
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-4">
              Let's Build Something.
            </h1>
            <p className="text-white/50 text-xl font-light mb-12">
              Got a vision? Let's talk.
            </p>

            <div className="space-y-2 mb-12">
              <p className="text-sm text-white/40 tracking-wide">
                <span className="opacity-70 mr-2">📍</span> Philippines — GMT+8
              </p>
              <p className="text-sm text-white/40 tracking-wide">
                <span className="opacity-70 mr-2">⏱</span> Usually responds within 24 hours
              </p>
            </div>

            <div className="mb-16">
              <a 
                href="mailto:contact@cazo.design" 
                className="text-3xl md:text-5xl font-bold tracking-tight text-white/90 hover:text-[#00D6FF] transition-all duration-300 border-b-2 border-transparent hover:border-[#00D6FF] inline-block pb-1"
              >
                contact@cazo.design
              </a>
            </div>

            {/* Social Pills */}
            <div className="flex flex-col gap-4 mt-auto">
              <a href="#" className="w-fit flex items-center group bg-white/[0.03] border border-white/[0.08] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10 rounded-full pl-2 pr-6 py-2 transition-all duration-300">
                <div className="bg-white/10 group-hover:bg-[#1877F2] p-2 rounded-full transition-colors mr-3">
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.54-4.5-10.02-10-10.02Z"/></svg>
                </div>
                <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">/cazo.design</span>
              </a>

              <a href="#" className="w-fit flex items-center group bg-white/[0.03] border border-white/[0.08] hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10 rounded-full pl-2 pr-6 py-2 transition-all duration-300">
                <div className="bg-white/10 group-hover:bg-[#E1306C] p-2 rounded-full transition-colors mr-3">
                  <svg className="w-4 h-4 fill-none stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </div>
                <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">@cazo_cf</span>
              </a>

              <a href="mailto:contact@cazo.design" className="w-fit flex items-center group bg-white/[0.03] border border-white/[0.08] hover:border-[#00D6FF]/50 hover:bg-[#00D6FF]/10 rounded-full pl-2 pr-6 py-2 transition-all duration-300">
                <div className="bg-white/10 group-hover:bg-[#00D6FF] p-2 rounded-full transition-colors mr-3">
                  <Mail className="w-4 h-4 text-white group-hover:text-[#050505]" />
                </div>
                <span className="text-sm font-medium text-white/60 group-hover:text-[#00D6FF] transition-colors">Send an Email</span>
              </a>
            </div>

          </motion.div>

          {/* RIGHT SIDE: Dedicated Social Cards */}
          <div className="flex flex-col gap-6 relative w-full mt-8 lg:mt-0">
            {/* Card 1: Facebook */}
            <motion.a
              href="#"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0, ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ y: -4, rotate: 0 }}
              style={{ rotate: "-1deg" }}
              className="group relative w-full bg-white/[0.03] border border-white/[0.08] hover:border-[#1877F2]/40 rounded-[20px] p-6 sm:p-8 transition-all duration-300 overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-4"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#1877F2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="p-4 rounded-full bg-white/[0.05] group-hover:bg-[#1877F2]/20 transition-colors duration-300 mt-1 sm:mt-0 self-start sm:self-center shrink-0">
                  <svg className="w-8 h-8 fill-white/40 group-hover:fill-[#1877F2] transition-colors duration-300" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.54-4.5-10.02-10-10.02Z"/></svg>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white/90 group-hover:text-white transition-colors mb-1">Facebook</h3>
                  <p className="text-white/40 group-hover:text-[#1877F2]/80 transition-colors w-full break-all sm:break-normal">/cazo.design</p>
                </div>
              </div>
              <div className="relative z-10 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300 sm:self-center">
                <span className="text-xs sm:text-sm font-semibold text-white/50 group-hover:text-[#1877F2] uppercase tracking-wider">Message Me</span>
                <span className="text-white/30 group-hover:text-[#1877F2] text-xl">→</span>
              </div>
            </motion.a>

            {/* Card 2: Instagram */}
            <motion.a
              href="#"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ y: -4, rotate: 0 }}
              style={{ rotate: "0deg" }}
              className="group relative w-full bg-white/[0.03] border border-white/[0.08] hover:border-[#E1306C]/40 rounded-[20px] p-6 sm:p-8 transition-all duration-300 overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-4"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#E1306C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="p-4 rounded-full bg-white/[0.05] group-hover:bg-[#E1306C]/20 transition-colors duration-300 mt-1 sm:mt-0 self-start sm:self-center shrink-0">
                  <svg className="w-8 h-8 fill-none stroke-white/40 group-hover:stroke-[#E1306C] transition-colors duration-300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white/90 group-hover:text-white transition-colors mb-1">Instagram</h3>
                  <p className="text-white/40 group-hover:text-[#E1306C]/80 transition-colors w-full break-all sm:break-normal">@cazo_cf</p>
                </div>
              </div>
              <div className="relative z-10 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300 sm:self-center">
                <span className="text-xs sm:text-sm font-semibold text-white/50 group-hover:text-[#E1306C] uppercase tracking-wider">Follow & DM</span>
                <span className="text-white/30 group-hover:text-[#E1306C] text-xl">→</span>
              </div>
            </motion.a>

            {/* Card 3: Email */}
            <motion.a
              href="mailto:contact@cazo.design"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ y: -4, rotate: 0 }}
              style={{ rotate: "1deg" }}
              className="group relative w-full bg-white/[0.03] border border-white/[0.08] hover:border-[#00D6FF]/40 rounded-[20px] p-6 sm:p-8 transition-all duration-300 overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-4"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00D6FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="p-4 rounded-full bg-white/[0.05] group-hover:bg-[#00D6FF]/20 transition-colors duration-300 mt-1 sm:mt-0 self-start sm:self-center shrink-0">
                  <Mail className="w-8 h-8 text-white/40 group-hover:text-[#00D6FF] transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white/90 group-hover:text-white transition-colors mb-1">Email</h3>
                  <p className="text-white/40 group-hover:text-[#00D6FF]/80 transition-colors w-full break-all sm:break-normal">contact@cazo.design</p>
                </div>
              </div>
              <div className="relative z-10 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300 sm:self-center">
                <span className="text-xs sm:text-sm font-semibold text-white/50 group-hover:text-[#00D6FF] uppercase tracking-wider">Send an Email</span>
                <span className="text-white/30 group-hover:text-[#00D6FF] text-xl">→</span>
              </div>
            </motion.a>
          </div>

        </motion.div>

        {/* BELOW COLUMNS */}
        <div className="max-w-4xl mx-auto w-full px-6 mt-32 mb-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={itemVariants}>
            <FAQ />
          </motion.div>
        </div>

        <MiniPortfolio />

      </div>

      <Footer />

    </main>
  );
}
