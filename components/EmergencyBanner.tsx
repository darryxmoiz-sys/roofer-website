"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiPhone, FiAlertTriangle } from "react-icons/fi";

export default function EmergencyBanner() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="relative py-20 px-4 sm:px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #6b0f1a 0%, #8B2635 50%, #C0392B 100%)" }}
    >
      {/* Animated pulse */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 m-auto w-96 h-96 rounded-full bg-white/10 pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-10 text-center lg:text-left">
        <div className="shrink-0">
          <motion.div
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
          >
            <FiAlertTriangle className="text-white mx-auto lg:mx-0" size={64} />
          </motion.div>
        </div>
        <div className="flex-1">
          <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
            24/7 Emergency Callout — We Respond Within 2 Hours
          </p>
          <h2 className="font-display font-black text-[clamp(2rem,5vw,4.5rem)] text-white uppercase leading-none">
            Roof Emergency?
            <br />
            Call Us Now.
          </h2>
          <p className="text-white/80 mt-3 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Storm damage, leaks, missing tiles, structural collapse — we cover all of Greater Manchester,
            24 hours a day, every day of the year. Don&apos;t wait until the damage gets worse.
          </p>
        </div>
        <div className="shrink-0 flex flex-col gap-4">
          <a href="tel:01611234567" className="bg-white text-[#8B2635] hover:bg-[#F7F5F0] font-black uppercase tracking-widest text-base px-10 py-5 flex items-center gap-3 transition-all duration-200 justify-center">
            <FiPhone size={20} />
            0161 123 4567
          </a>
          <Link href="/emergency" className="border-2 border-white text-white hover:bg-white hover:text-[#8B2635] font-bold uppercase tracking-widest text-sm px-10 py-4 transition-all duration-200 text-center">
            Emergency Info
          </Link>
        </div>
      </div>
    </section>
  );
}
