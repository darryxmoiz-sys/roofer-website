"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  MdRoofing, MdHome, MdWater, MdBrush, MdWarning, MdFireplace
} from "react-icons/md";
import { HiArrowRight } from "react-icons/hi";

const services = [
  {
    icon: MdRoofing,
    title: "Tile & Slate Roofing",
    desc: "Full re-roofs and individual tile replacements in natural slate, concrete tile and clay pantile. Sourced from UK suppliers for perfect weatherproofing.",
    href: "/services#tiles",
  },
  {
    icon: MdHome,
    title: "Flat Roofing",
    desc: "EPDM rubber, GRP fibreglass and torch-on felt systems for extensions, garages and commercial properties. 25-year membrane guarantee available.",
    href: "/services#flat",
  },
  {
    icon: MdWater,
    title: "Guttering & Drainage",
    desc: "Full gutter replacements, cleaning, repairs and new downpipe installations. Stop the leaks before they become structural problems.",
    href: "/services#guttering",
  },
  {
    icon: MdBrush,
    title: "Fascias & Soffits",
    desc: "uPVC fascia, soffit and bargeboards fitted to the highest standard. Ventilated soffits prevent condensation and extend roof life significantly.",
    href: "/services#fascias",
  },
  {
    icon: MdWarning,
    title: "Emergency Repairs",
    desc: "Storm damage, fallen trees, sudden leaks — we respond within 2 hours, 24/7, 365 days a year. Temporary and permanent repairs available.",
    href: "/emergency",
  },
  {
    icon: MdFireplace,
    title: "Chimney Work",
    desc: "Repointing, flashing repairs, stack rebuilding, pot replacement and full chimney removal with structural guarantees. HETAS registered partners.",
    href: "/services#chimney",
  },
];

export default function ServicesGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="bg-[#1C1C1C] py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">What We Do</p>
          <h2 className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] text-white uppercase leading-none">
            Complete Roofing
            <br />
            <span className="text-[#8B2635]">Solutions</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4A843] mt-6" />
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link
                href={s.href}
                className="block group bg-[#252525] border border-white/5 p-8 card-hover h-full transition-all duration-300 hover:border-[#8B2635]/50"
              >
                <div className="w-14 h-14 bg-[#8B2635]/10 group-hover:bg-[#8B2635] flex items-center justify-center mb-6 transition-all duration-300">
                  <s.icon className="text-[#8B2635] group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 className="font-display font-black text-2xl text-white uppercase tracking-wide mb-3 group-hover:text-[#D4A843] transition-colors">
                  {s.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{s.desc}</p>
                <span className="flex items-center gap-2 text-[#D4A843] text-sm font-bold uppercase tracking-wider group-hover:gap-4 transition-all duration-300">
                  Learn More <HiArrowRight />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
