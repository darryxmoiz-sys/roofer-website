"use client";
import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-[#1C1C1C]/85" />
      <div className="relative max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-label mb-3"
        >
          What We Offer
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display font-black text-[clamp(3rem,8vw,7rem)] text-white uppercase leading-none mb-6"
        >
          Roofing <span className="text-[#8B2635]">Services</span>
          <br />
          in Manchester
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/70 text-lg max-w-2xl leading-relaxed"
        >
          From a single broken tile to a full commercial re-roof, every job is handled by our
          in-house team — no subcontractors, no excuses, and a written guarantee on every job.
        </motion.p>
      </div>
    </section>
  );
}
