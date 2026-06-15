"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiClock, FiShield, FiTool, FiFileText } from "react-icons/fi";

const situations = [
  "Roof tiles blown off in a storm",
  "Active water leak into property",
  "Tree fallen onto roof",
  "Lead flashing pulled away",
  "Structural roof failure",
  "Ridge tiles displaced",
  "Chimney stack collapse",
  "Skylights or Velux damaged",
  "Flat roof split or bubbling",
  "Gutter collapse causing ingress",
];

const process = [
  { icon: FiClock,    step: "01", title: "Call Us",         body: "Call 0161 123 4567 any time, day or night. Our emergency line is answered 24/7 by a roofer, not a call centre." },
  { icon: FiTool,     step: "02", title: "2-Hour Response",  body: "We aim to have an operative at your property within 2 hours. We carry materials in our vans for most common emergency repairs." },
  { icon: FiShield,   step: "03", title: "Make Safe",       body: "We first make your property safe and weathertight. Temporary repairs are available where full repair isn't possible same-day." },
  { icon: FiFileText, step: "04", title: "Written Quote",   body: "A full written quote for permanent repair is provided before any work begins. Fixed price, no hidden extras." },
];

export default function EmergencyServices() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="bg-[#1C1C1C] py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Situations */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <p className="section-label mb-3">We Cover</p>
            <h2 className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white uppercase leading-none mb-8">
              Emergency <span className="text-[#8B2635]">Situations</span>
            </h2>
            <ul className="grid grid-cols-2 gap-3">
              {situations.map((s) => (
                <li key={s} className="flex items-start gap-2 text-white/70 text-sm">
                  <span className="w-1.5 h-1.5 bg-[#C0392B] mt-1.5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 bg-[#8B2635]/10 border border-[#8B2635]/30 p-5">
              <p className="text-white/80 text-sm leading-relaxed">
                <strong className="text-white">Insurance claim?</strong> We work directly with all major insurers and can provide a full damage report and photographic evidence to support your claim.
              </p>
            </div>
          </motion.div>

          {/* Process */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <p className="section-label mb-3">How It Works</p>
            <h2 className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white uppercase leading-none mb-8">
              Our Emergency <span className="text-[#8B2635]">Process</span>
            </h2>
            <div className="space-y-6">
              {process.map((p) => (
                <div key={p.step} className="flex gap-5">
                  <div className="shrink-0 w-12 h-12 bg-[#8B2635]/10 border border-[#8B2635]/30 flex items-center justify-center">
                    <p.icon className="text-[#8B2635]" size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[#D4A843] text-xs font-black">{p.step}</span>
                      <h3 className="font-display font-black text-lg text-white uppercase">{p.title}</h3>
                    </div>
                    <p className="text-white/55 text-sm leading-relaxed">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
