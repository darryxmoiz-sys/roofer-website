"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function EmergencyContact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="bg-[#141414] py-20 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="section-label mb-3">Contact Now</p>
          <h2 className="font-display font-black text-[clamp(2.5rem,7vw,6rem)] text-white uppercase leading-none mb-6">
            Don&apos;t Wait.
            <br />
            <span className="text-[#8B2635]">Call Now.</span>
          </h2>
          <p className="text-white/60 max-w-md mx-auto mb-10">
            Every minute matters with a roof emergency. Water gets in, damage spreads, costs escalate. Our team is standing by right now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:01611234567"
              className="inline-flex items-center justify-center gap-3 bg-[#8B2635] hover:bg-[#C0392B] text-white font-black uppercase tracking-widest text-lg px-12 py-6 transition-all duration-300"
            >
              <FiPhone size={24} /> 0161 123 4567
            </a>
            <a
              href="https://wa.me/441611234567?text=EMERGENCY%20-%20I%20need%20urgent%20roof%20repair"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20b958] text-white font-black uppercase tracking-widest text-lg px-12 py-6 transition-all duration-300"
            >
              <FaWhatsapp size={24} /> WhatsApp
            </a>
          </div>
          <p className="text-white/30 text-xs mt-6">Calls answered 24 hours a day, 7 days a week, 365 days a year including Bank Holidays.</p>
        </motion.div>
      </div>
    </section>
  );
}
