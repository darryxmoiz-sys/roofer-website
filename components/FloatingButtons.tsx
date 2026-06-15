"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Mobile sticky call bar */}
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 sm:hidden"
          >
            <a
              href="tel:01611234567"
              className="flex items-center justify-center gap-3 bg-[#8B2635] text-white font-black uppercase tracking-widest text-sm py-4 w-full"
            >
              <FiPhone size={18} />
              Call Now: 0161 123 4567
            </a>
          </motion.div>

          {/* Desktop floating buttons */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            className="fixed bottom-8 right-6 z-50 hidden sm:flex flex-col gap-3"
          >
            {/* WhatsApp */}
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/441611234567?text=Hi%2C%20I%27d%20like%20a%20free%20roof%20inspection%20quote"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-[#25D366] flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] rounded-full"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={26} className="text-white" />
            </motion.a>
            {/* Phone */}
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="tel:01611234567"
              className="w-14 h-14 bg-[#8B2635] flex items-center justify-center shadow-[0_4px_20px_rgba(139,38,53,0.5)] rounded-full"
              aria-label="Phone"
            >
              <FiPhone size={22} className="text-white" />
            </motion.a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
