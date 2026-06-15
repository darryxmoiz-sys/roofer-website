"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const projects = [
  { id: 1, title: "Victorian Terrace Re-Roof",       location: "Didsbury",   type: "Tile & Slate", before: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=75", after: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=75" },
  { id: 2, title: "Flat Roof Extension",             location: "Chorlton",   type: "Flat Roof",    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75", after: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=75" },
  { id: 3, title: "Storm Damage Repair",             location: "Salford",    type: "Emergency",    before: "https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?w=600&q=75", after: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=75" },
  { id: 4, title: "Chimney Full Rebuild",            location: "Trafford",   type: "Chimney",      before: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=75", after: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=75" },
  { id: 5, title: "Guttering & Fascia Replacement", location: "Wythenshawe", type: "Guttering",   before: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=600&q=75", after: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=75" },
  { id: 6, title: "Slate Roof New Build",            location: "Altrincham", type: "Tile & Slate", before: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=75", after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=75" },
];

const filters = ["All", "Tile & Slate", "Flat Roof", "Guttering", "Chimney", "Emergency"];

function ProjectCard({ p }: { p: typeof projects[0] }) {
  const [showAfter, setShowAfter] = useState(false);
  const { ref, inView }            = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="group bg-[#252525] border border-white/5 overflow-hidden card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => setShowAfter(!showAfter)}>
        <img
          src={showAfter ? p.after : p.before}
          alt={p.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-[#1C1C1C]/80 text-white text-xs font-black uppercase tracking-widest px-3 py-1">
          {showAfter ? "After" : "Before"}
        </div>
        <div className="absolute bottom-3 right-3 bg-[#D4A843] text-[#1C1C1C] text-xs font-black uppercase px-2 py-1">
          Tap to {showAfter ? "see before" : "see after"}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[#D4A843] text-xs font-bold uppercase tracking-wider">{p.type}</span>
          <span className="text-white/40 text-xs">{p.location}</span>
        </div>
        <h3 className="font-display font-black text-xl text-white uppercase">{p.title}</h3>
      </div>
    </motion.div>
  );
}

export default function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section className="bg-[#1C1C1C] py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 text-sm font-bold uppercase tracking-wide border transition-all duration-200 ${
                filter === f
                  ? "bg-[#8B2635] border-[#8B2635] text-white"
                  : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((p) => <ProjectCard key={p.id} p={p} />)}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
