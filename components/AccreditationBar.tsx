"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiAward, FiCheckSquare, FiThumbsUp, FiStar } from "react-icons/fi";

const accreditations = [
  { icon: FiAward,       name: "NFRC",              sub: "National Federation of Roofing Contractors", color: "#D4A843" },
  { icon: FiCheckSquare, name: "TrustMark",          sub: "Government-endorsed quality scheme",         color: "#4A5568" },
  { icon: FiThumbsUp,    name: "Which? Trusted",     sub: "Trusted Trader since 2015",                  color: "#8B2635" },
  { icon: FiStar,        name: "Checkatrade",        sub: "Average 9.8 / 10 rating",                    color: "#D4A843" },
];

export default function AccreditationBar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="bg-[#252525] py-16 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center text-white/40 text-xs uppercase tracking-widest mb-10"
        >
          Verified Accreditations &amp; Memberships
        </motion.p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
          {accreditations.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-[#252525] py-8 px-6 flex flex-col items-center text-center group hover:bg-[#1C1C1C] transition-colors duration-300"
            >
              <div
                className="w-14 h-14 flex items-center justify-center mb-4 rounded-full"
                style={{ background: a.color + "20" }}
              >
                <a.icon style={{ color: a.color }} size={26} />
              </div>
              <p className="font-display font-black text-xl text-white uppercase">{a.name}</p>
              <p className="text-white/50 text-xs mt-1 leading-relaxed">{a.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
