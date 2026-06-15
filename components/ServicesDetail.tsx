"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";

const services = [
  {
    id: "tiles",
    title: "Tile & Slate Roofing",
    tag: "Residential & Commercial",
    body: [
      "Whether you need a handful of replacement concrete tiles or a complete natural Welsh slate re-roof, our roofers carry out every stage in-house. We source materials directly from UK manufacturers to guarantee quality and colour consistency.",
      "All new roof installations include a full breathable membrane, new treated batten, stainless steel fixings and a ridge cap system that meets or exceeds BS 5534 specifications. We also carry out emergency tile replacements, repointing and moss treatment.",
    ],
    features: ["Natural Welsh Slate", "Concrete & Clay Tiles", "Pantile Systems", "Ridge & Verge Work", "Moss Treatment", "BS 5534 Compliant"],
    guarantee: "10-Year Written Guarantee",
  },
  {
    id: "flat",
    title: "Flat Roofing",
    tag: "EPDM · GRP · Torch-On",
    body: [
      "Flat roofs fail when the wrong system is chosen or badly fitted. We offer three proven systems depending on your property and budget: EPDM rubber for maximum longevity, GRP fibreglass for seamless strength, and torch-on felt for cost-effective performance.",
      "Every flat roof installation includes proper insulation boarding, drip edging, outlets and rainwater collection. We survey your existing roof drainage before starting to ensure water exits efficiently.",
    ],
    features: ["EPDM Rubber Roofing", "GRP Fibreglass", "Torch-On Felt", "Full Insulation", "Drainage Design", "25-Year Membrane Guarantee"],
    guarantee: "25-Year Membrane Guarantee",
  },
  {
    id: "guttering",
    title: "Guttering & Drainage",
    tag: "Repair · Replace · Clean",
    body: [
      "Blocked or broken gutters are the single biggest cause of damp in UK homes. We install, repair and replace all types of guttering — uPVC, cast iron and aluminium — across Greater Manchester.",
      "Our gutter cleaning service removes all debris, moss and blockages and includes a full flush test. We also install gutter guards to prevent recurring problems. We carry matching profile brackets and unions for seamless repairs.",
    ],
    features: ["uPVC Guttering", "Cast Iron Guttering", "Full Gutter Replacement", "Downpipe Installation", "Gutter Cleaning", "Gutter Guards"],
    guarantee: "5-Year Guarantee",
  },
  {
    id: "fascias",
    title: "Fascias, Soffits & Bargeboards",
    tag: "uPVC · Low Maintenance",
    body: [
      "Rotting timber fascias not only look poor — they allow moisture into your roof structure and provide entry points for birds and pests. Our uPVC replacements are maintenance-free, available in 20+ colours and fitted to last.",
      "We always install ventilated soffits to NHBC standards, ensuring adequate airflow through the roof void. This prevents condensation, extends felt life and is a requirement for any warranty-backed roofing work.",
    ],
    features: ["uPVC Fascia Boards", "Ventilated Soffits", "uPVC Bargeboards", "20+ Colour Options", "NHBC Standard", "Bird Protection"],
    guarantee: "10-Year Guarantee",
  },
  {
    id: "chimney",
    title: "Chimney Repairs & Rebuilds",
    tag: "Repointing · Flashing · Rebuilds",
    body: [
      "Chimneys are exposed to more weather than any other part of your house. Failed mortar, cracked pots and deteriorated lead flashing allow water to track directly into your property. We carry out full chimney surveys and produce written reports before any work begins.",
      "From simple repointing to complete stack removal and structural rebuilds, our masons and roofers work together to deliver a weathertight result. All lead flashing is Code 4 minimum, dressed properly and sealed with correct soakers and step flashing.",
    ],
    features: ["Stack Repointing", "Lead Flashing", "Chimney Pot Replacement", "Full Rebuild", "CCTV Survey", "Stack Removal"],
    guarantee: "10-Year Guarantee",
  },
];

function ServiceBlock({ s, index }: { s: typeof services[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const even = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      id={s.id}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`grid lg:grid-cols-2 gap-12 items-start py-20 border-t border-white/5 ${even ? "" : ""}`}
    >
      {/* Text */}
      <div className={even ? "" : "lg:order-2"}>
        <span className="section-label block mb-2">{s.tag}</span>
        <h2 className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white uppercase leading-none mb-6">
          {s.title}
        </h2>
        {s.body.map((para, i) => (
          <p key={i} className="text-white/60 leading-relaxed mb-4 text-sm">{para}</p>
        ))}
        <div className="mt-6 inline-block bg-[#D4A843]/10 border border-[#D4A843]/30 px-4 py-2">
          <span className="text-[#D4A843] text-sm font-bold">{s.guarantee}</span>
        </div>
        <div className="mt-8">
          <Link href="/free-inspection" className="btn-primary">Get Free Quote</Link>
        </div>
      </div>

      {/* Features */}
      <div className={even ? "" : "lg:order-1"}>
        <div className="bg-[#252525] border border-white/5 p-8">
          <h3 className="font-display font-black text-xl text-white uppercase mb-6">Includes</h3>
          <ul className="grid grid-cols-2 gap-3">
            {s.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-white/70 text-sm">
                <span className="w-1.5 h-1.5 bg-[#8B2635] shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesDetail() {
  return (
    <section className="bg-[#1C1C1C] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {services.map((s, i) => (
          <ServiceBlock key={s.id} s={s} index={i} />
        ))}
      </div>
    </section>
  );
}
