"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "David & Claire Thornton",
    area: "Didsbury",
    rating: 5,
    text: "Pinnacle replaced our entire roof after storm damage. From the initial inspection to the final clean-up, every single person was professional, tidy and considerate. The quality of the work is exceptional — our neighbours have already asked for their number. Wouldn't use anyone else.",
  },
  {
    name: "Mohammed Rahman",
    area: "Salford",
    rating: 5,
    text: "Called at 11pm on a Sunday after a tile came off during heavy rain. They had someone out within 90 minutes with a temporary fix and returned Monday to do a full repair. Price was exactly as quoted — not a penny more. Absolute lifesavers.",
  },
  {
    name: "Janet Blackwell",
    area: "Chorlton",
    rating: 5,
    text: "Three quotes, and Pinnacle weren't the cheapest — but they were the only ones who gave me a full written survey report and a legally binding guarantee. 8 months on, not a single issue. Money very well spent.",
  },
  {
    name: "Paul Gregson",
    area: "Trafford",
    rating: 5,
    text: "Had a complicated chimney job that two other companies had walked away from. Pinnacle's guys assessed it properly, gave me a clear fixed price and delivered exactly what they promised. Chimney looks brand new. Brilliant team.",
  },
  {
    name: "Susan & Mike Davies",
    area: "Stockport",
    rating: 5,
    text: "The before and after photos of our flat roof extension are unbelievable — it was a complete disaster. The GRP fibreglass system they installed is rock solid. 25-year guarantee on the membrane gives us complete peace of mind.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FiStar key={i} className="fill-[#D4A843] text-[#D4A843]" size={16} />
      ))}
    </div>
  );
}

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const { ref, inView }        = useInView({ triggerOnce: true, threshold: 0.1 });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section ref={ref} className="bg-[#1C1C1C] py-24 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Customer Reviews</p>
          <h2 className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] text-white uppercase leading-none">
            What Manchester
            <br />
            <span className="text-[#8B2635]">Says About Us</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <Stars count={5} />
            <span className="text-[#D4A843] font-black text-lg">4.9 / 5</span>
            <span className="text-white/50 text-sm">from 247 reviews</span>
          </div>
        </motion.div>

        {/* Main card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="bg-[#252525] border border-white/5 p-10 sm:p-14"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-8">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="w-16 h-16 bg-[#8B2635] flex items-center justify-center font-display font-black text-2xl text-white">
                    {testimonials[current].name[0]}
                  </div>
                </div>
                <div className="flex-1">
                  <Stars count={testimonials[current].rating} />
                  <p className="text-white text-lg sm:text-xl leading-relaxed mt-4 mb-6 italic font-light">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>
                  <div>
                    <p className="text-white font-bold">{testimonials[current].name}</p>
                    <p className="text-[#D4A843] text-sm">{testimonials[current].area}, Greater Manchester</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2 bg-[#8B2635]"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-[#8B2635] hover:border-[#8B2635] transition-all duration-200"
              >
                <FiChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-[#8B2635] hover:border-[#8B2635] transition-all duration-200"
              >
                <FiChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
