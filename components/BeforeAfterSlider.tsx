"use client";
import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const projects = [
  {
    title: "Moss-Covered Victorian Re-Roof",
    location: "Didsbury, Manchester",
    desc: "Full strip and re-roof on a 3-bed Victorian terrace. 1,400 natural Welsh slate tiles replaced, new breathable membrane, batten and ridge work.",
    before: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=900&q=80",
    after:  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=80",
  },
  {
    title: "Garage Flat Roof Replacement",
    location: "Chorlton, Manchester",
    desc: "Failed felt roof replaced with GRP fibreglass system. Fully seamless, 25-year membrane guarantee. Completed in a single day.",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    after:  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=900&q=80",
  },
  {
    title: "Storm-Damaged Semi-Detached",
    location: "Salford, Greater Manchester",
    desc: "Post-storm emergency repair escalated into a full re-roof. 60 tiles replaced, new lead flashing to chimney, full ridge repointing.",
    before: "https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?w=900&q=80",
    after:  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80",
  },
];

function Slider({ before, after, title }: { before: string; after: string; title: string }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct  = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/9] select-none overflow-hidden cursor-ew-resize"
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseDown={(e) => { dragging.current = true; move(e.clientX); }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchMove={(e) => move(e.touches[0].clientX)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
    >
      {/* After (full) */}
      <img
        src={after}
        alt={`After — ${title}`}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={before}
          alt={`Before — ${title}`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-[#1C1C1C]/80 text-white text-xs font-black uppercase tracking-widest px-3 py-1">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-[#8B2635]/90 text-white text-xs font-black uppercase tracking-widest px-3 py-1">
        After
      </div>

      {/* Handle */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-[#D4A843] pointer-events-none"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#D4A843] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,168,67,0.7)]">
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
            <path d="M1 7H21M1 7L5 3M1 7L5 11M21 7L17 3M21 7L17 11" stroke="#1C1C1C" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSlider() {
  const [active, setActive] = useState(0);
  const { ref, inView }      = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="bg-[#141414] py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <p className="section-label mb-3">Real Transformations</p>
          <h2 className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] text-white uppercase leading-none">
            Before &amp; After
            <br />
            <span className="text-[#8B2635]">Manchester Roofs</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4A843] mt-6" />
        </motion.div>

        {/* Project tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {projects.map((p, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-sm font-bold uppercase tracking-wide px-5 py-2.5 border transition-all duration-200 ${
                active === i
                  ? "bg-[#8B2635] border-[#8B2635] text-white"
                  : "border-white/20 text-white/60 hover:border-white/50"
              }`}
            >
              {p.location}
            </button>
          ))}
        </div>

        {/* Slider */}
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="border border-white/10"
        >
          <Slider
            before={projects[active].before}
            after={projects[active].after}
            title={projects[active].title}
          />
          {/* Info bar */}
          <div className="bg-[#252525] px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-black text-2xl text-white uppercase">
                {projects[active].title}
              </h3>
              <p className="text-[#D4A843] text-sm font-medium mt-0.5">{projects[active].location}</p>
              <p className="text-white/60 text-sm mt-2 max-w-xl">{projects[active].desc}</p>
            </div>
            <a href="/gallery" className="btn-primary shrink-0">View Full Gallery</a>
          </div>
        </motion.div>

        <p className="text-white/40 text-xs mt-4 text-center">
          Drag the handle left and right to compare before and after
        </p>
      </div>
    </section>
  );
}
