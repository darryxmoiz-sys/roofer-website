"use client";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-6 bg-[#1C1C1C]">
      <div
        className="absolute inset-0 bg-center bg-cover opacity-25"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/70 to-[#1C1C1C]" />
      <div className="relative max-w-6xl mx-auto">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mb-3">
          Our Story
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display font-black text-[clamp(3rem,8vw,7rem)] text-white uppercase leading-none"
        >
          About <span className="text-[#8B2635]">Pinnacle</span>
          <br />Roofing
        </motion.h1>
      </div>
    </section>
  );
}
