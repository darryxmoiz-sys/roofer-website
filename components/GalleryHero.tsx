"use client";
import { motion } from "framer-motion";

export default function GalleryHero() {
  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-6 overflow-hidden bg-[#1C1C1C]">
      <div
        className="absolute inset-0 bg-center bg-cover opacity-30"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/60 to-[#1C1C1C]" />
      <div className="relative max-w-6xl mx-auto">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mb-3">
          Our Work
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display font-black text-[clamp(3rem,8vw,7rem)] text-white uppercase leading-none mb-4"
        >
          Project <span className="text-[#8B2635]">Gallery</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/70 max-w-xl leading-relaxed"
        >
          Real roofs, real results. Every project photographed before and after so you can judge the quality of our work for yourself.
        </motion.p>
      </div>
    </section>
  );
}
