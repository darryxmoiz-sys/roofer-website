"use client";
import { motion } from "framer-motion";
import { FiPhone } from "react-icons/fi";

export default function EmergencyHero() {
  return (
    <section
      className="relative pt-36 pb-24 px-4 sm:px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #3d0a10 0%, #8B2635 100%)" }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0, 0.15] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute inset-0 m-auto w-[600px] h-[600px] rounded-full bg-white/10 pointer-events-none"
      />
      <div className="relative max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block bg-white/10 px-4 py-2 mb-6">
          <span className="text-white text-sm font-bold uppercase tracking-widest">🚨 24/7 Emergency Roofing — We Respond Within 2 Hours</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display font-black text-[clamp(3rem,9vw,8rem)] text-white uppercase leading-none mb-6"
        >
          Emergency
          <br />
          Roof Repair
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/80 text-xl max-w-xl mx-auto mb-10"
        >
          Storm damage, sudden leaks, missing tiles, collapsed sections — we cover all of Greater Manchester, all hours, all year.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <a
            href="tel:01611234567"
            className="inline-flex items-center gap-4 bg-white text-[#8B2635] hover:bg-[#F7F5F0] font-black uppercase tracking-widest text-xl px-12 py-6 transition-all duration-300"
          >
            <FiPhone size={26} />
            0161 123 4567
          </a>
        </motion.div>
      </div>
    </section>
  );
}
