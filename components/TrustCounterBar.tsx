"use client";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  { value: 1847, suffix: "+", label: "Roofs Completed",    sublabel: "Across Greater Manchester" },
  { value: 22,   suffix: "",  label: "Years Trading",       sublabel: "Est. 2002" },
  { value: 10,   suffix: "-Year", label: "Written Guarantee", sublabel: "On all roof work" },
  { value: 247,  suffix: "+", label: "5-Star Reviews",     sublabel: "Google & Checkatrade" },
];

export default function TrustCounterBar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="bg-[#8B2635] py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center"
            >
              <div className="font-display font-black text-[clamp(2.5rem,5vw,4rem)] text-white leading-none">
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : (
                  "0"
                )}
                <span className="text-[#D4A843]">{stat.suffix}</span>
              </div>
              <div className="text-white font-bold uppercase tracking-wide text-sm mt-1">
                {stat.label}
              </div>
              <div className="text-white/60 text-xs mt-0.5">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
