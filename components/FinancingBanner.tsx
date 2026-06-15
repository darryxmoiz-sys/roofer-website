"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiPercent } from "react-icons/fi";

export default function FinancingBanner() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="relative py-20 px-4 sm:px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #2d1b20 0%, #1C1C1C 50%, #1a1e2d 100%)" }}
    >
      {/* Decorative */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "repeating-linear-gradient(45deg, #D4A843 0, #D4A843 1px, transparent 0, transparent 50%)",
        backgroundSize: "24px 24px",
      }} />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16"
        >
          {/* Icon */}
          <div className="shrink-0 w-24 h-24 bg-[#D4A843] flex items-center justify-center">
            <FiPercent className="text-[#1C1C1C]" size={44} />
          </div>

          {/* Text */}
          <div className="text-center lg:text-left">
            <p className="section-label mb-2">Flexible Payments</p>
            <h2 className="font-display font-black text-[clamp(2rem,5vw,4.5rem)] text-white uppercase leading-none mb-3">
              0% Finance Available
              <br />
              <span className="text-[#D4A843]">Spread The Cost</span>
            </h2>
            <p className="text-white/60 max-w-lg leading-relaxed">
              Don&apos;t let budget hold you back from a safe roof. We work with leading finance providers to offer
              0% interest payment plans over 12, 24 or 36 months. Subject to status. Representative APR 0%.
            </p>
            <div className="flex flex-wrap gap-6 mt-5 justify-center lg:justify-start text-sm">
              {["No deposit required", "Instant decision", "No early repayment fees"].map((f) => (
                <span key={f} className="flex items-center gap-2 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]" />
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="shrink-0">
            <Link href="/contact" className="btn-primary px-10 py-5 text-base whitespace-nowrap">
              Check Eligibility
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
