"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiPhone, FiCheckCircle } from "react-icons/fi";
import { HiArrowRight } from "react-icons/hi";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y      = useTransform(scrollYProgress, [0, 1], ["0%",  "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1632888253786-4a723f4f4e27?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/85 via-[#1C1C1C]/70 to-[#1C1C1C]" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-32 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#8B2635]/20 border border-[#8B2635]/40 px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#D4A843] animate-pulse-slow" />
          <span className="text-[#D4A843] text-xs font-bold uppercase tracking-widest">
            Manchester&apos;s No.1 Rated Roofing Contractor
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-[clamp(3rem,9vw,8rem)] font-display font-black text-white uppercase leading-[0.9] mb-6"
        >
          Expert Roofing
          <br />
          <span className="text-[#8B2635]">in Manchester</span>
          <br />
          <span className="text-[#D4A843]">— Guaranteed.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          Fully insured, NFRC registered roofers with over 20 years protecting Manchester homes.
          Every job backed by a <strong className="text-white">10-year written guarantee</strong>.
        </motion.p>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-white/70"
        >
          {["NFRC Registered", "TrustMark Approved", "10-Year Guarantee", "Free Inspections"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <FiCheckCircle className="text-[#D4A843]" size={16} />
              {t}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/free-inspection" className="btn-primary text-base px-10 py-5 group">
            Get Free Inspection
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
          </Link>
          <a href="tel:01611234567" className="btn-secondary text-base px-10 py-5">
            <FiPhone size={18} />
            Emergency: 0161 123 4567
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
