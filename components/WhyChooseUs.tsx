"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiShield, FiFileText, FiGift, FiHeart } from "react-icons/fi";

const pillars = [
  {
    icon: FiShield,
    title: "Fully Insured",
    body: "£5 million public liability insurance on every job. All operatives DBS checked and Health & Safety certified.",
    highlight: "£5M Cover",
  },
  {
    icon: FiFileText,
    title: "Written Guarantee",
    body: "Every single job comes with a minimum 10-year written guarantee. Not verbal — signed, dated and legally binding.",
    highlight: "10-Year Written",
  },
  {
    icon: FiGift,
    title: "Free Quotes",
    body: "Full written quotes provided at no charge. No call-out fee, no obligation. We price fairly — no drip pricing.",
    highlight: "No Hidden Costs",
  },
  {
    icon: FiHeart,
    title: "Family Business",
    body: "Manchester-born, Manchester-raised. The same family has been protecting Greater Manchester roofs since 2002.",
    highlight: "Est. 2002",
  },
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="bg-[#252525] py-24 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">The Pinnacle Difference</p>
          <h2 className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] text-white uppercase leading-none">
            Why Manchester
            <br />
            <span className="text-[#8B2635]">Trusts Us</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4A843] mt-6 mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="bg-[#252525] p-8 group hover:bg-[#1C1C1C] transition-colors duration-300"
            >
              <div className="w-16 h-16 bg-[#8B2635]/10 group-hover:bg-[#8B2635]/20 flex items-center justify-center mb-6 transition-all duration-300">
                <p.icon className="text-[#8B2635]" size={30} />
              </div>
              <div className="text-[#D4A843] text-xs font-black uppercase tracking-widest mb-2">
                {p.highlight}
              </div>
              <h3 className="font-display font-black text-2xl text-white uppercase mb-3 leading-none">
                {p.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
