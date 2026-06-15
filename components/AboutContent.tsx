"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiUsers, FiTool, FiMapPin, FiAward } from "react-icons/fi";

const team = [
  { name: "James Hargreaves", role: "Managing Director & Lead Roofer", bio: "James started Pinnacle from the back of a Transit van in 2002. A 3rd-generation roofer from Gorton, he holds NVQ Level 3 in Roofing Occupations and personally oversees every major project.", initial: "J" },
  { name: "Sharon Hargreaves",  role: "Operations Director",             bio: "Sharon handles everything from customer scheduling to supplier relationships. Her 15 years in construction project management ensures every job runs on time and within budget.",            initial: "S" },
  { name: "Chris Barlow",       role: "Senior Roofer — Flat & GRP",     bio: "Chris is our flat roofing specialist with 12 years on EPDM and GRP systems. Every flat roof installation is signed off by Chris personally.",                                               initial: "C" },
  { name: "Pete Donnelly",      role: "Senior Roofer — Tile & Slate",   bio: "Pete trained as a slater in the Lake District before moving to Manchester. Natural slate, machine-made concrete, reclaimed pantile — Pete can lay any of them to perfection.",              initial: "P" },
];

export default function AboutContent() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="bg-[#1C1C1C] py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label mb-3">Established 2002</p>
            <h2 className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white uppercase leading-none mb-8">
              Manchester&apos;s Roof.<br />
              <span className="text-[#8B2635]">Our Responsibility.</span>
            </h2>
            <div className="space-y-4 text-white/65 text-sm leading-relaxed">
              <p>
                Pinnacle Roofing was founded in 2002 by James Hargreaves — a 3rd-generation roofer who grew up watching his grandfather work the rooftops of Gorton. What started as a one-man operation working out of a Transit van is now a 14-strong team protecting Manchester roofs from Altrincham to Eccles and everywhere in between.
              </p>
              <p>
                We&apos;ve always done things differently. We never subcontract work — every single operative on a Pinnacle job is directly employed by us, trained to our standards and subject to our quality guarantee. When you call us, the same people who quote your job are the ones who complete it.
              </p>
              <p>
                Over 1,800 completed roofs later, our reputation is built on one simple principle: we do what we say, when we say, for the price we quoted. Not a penny more. And everything in writing.
              </p>
            </div>
          </motion.div>

          {/* Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: FiUsers,   title: "14-Strong Team",     body: "All directly employed. No subcontractors. Ever." },
              { icon: FiTool,    title: "In-House Only",      body: "Your job is done by our people, from start to finish." },
              { icon: FiMapPin,  title: "Manchester Born",    body: "We&apos;re local. We know Manchester weather. We build accordingly." },
              { icon: FiAward,   title: "NFRC Registered",   body: "Full membership of the National Federation of Roofing Contractors." },
            ].map((v, i) => (
              <div key={i} className="bg-[#252525] border border-white/5 p-6 group hover:border-[#8B2635]/40 transition-all duration-300">
                <v.icon className="text-[#D4A843] mb-3" size={24} />
                <h3 className="font-display font-black text-lg text-white uppercase mb-2">{v.title}</h3>
                <p className="text-white/55 text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: v.body }} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="section-label mb-3">Meet the Team</p>
          <h2 className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white uppercase leading-none mb-10">
            The People <span className="text-[#8B2635]">Behind the Roofs</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                className="bg-[#252525] border border-white/5 p-6"
              >
                <div className="w-16 h-16 bg-[#8B2635] flex items-center justify-center font-display font-black text-2xl text-white mb-4">
                  {member.initial}
                </div>
                <h3 className="font-display font-black text-lg text-white uppercase leading-tight mb-0.5">{member.name}</h3>
                <p className="text-[#D4A843] text-xs font-bold mb-3">{member.role}</p>
                <p className="text-white/55 text-xs leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
