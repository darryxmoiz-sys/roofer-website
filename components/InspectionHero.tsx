"use client";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

export default function InspectionHero() {
  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-6 bg-[#1C1C1C]">
      <div
        className="absolute inset-0 bg-center bg-cover opacity-20"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1632888253786-4a723f4f4e27?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/80 to-[#1C1C1C]" />
      <div className="relative max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block bg-[#D4A843]/10 border border-[#D4A843]/30 px-4 py-2 mb-6">
          <span className="text-[#D4A843] text-sm font-bold uppercase tracking-widest">100% Free — No Obligation</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display font-black text-[clamp(3rem,8vw,7rem)] text-white uppercase leading-none mb-6"
        >
          Free Roof <span className="text-[#8B2635]">Inspection</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/70 text-lg max-w-xl mx-auto mb-8 leading-relaxed"
        >
          One of our NFRC-registered surveyors will visit your property, inspect your roof thoroughly and provide a full written report — completely free of charge.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 text-sm text-white/70"
        >
          {["No call-out fee", "Full written report", "No high-pressure sales", "NFRC-registered surveyor"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <FiCheckCircle className="text-[#D4A843]" size={16} />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
