"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCheckCircle, FiCircle, FiAlertTriangle } from "react-icons/fi";

const questions = [
  { id: 1, text: "Have you noticed any water stains on your ceilings or walls?", weight: 3 },
  { id: 2, text: "Are there any missing, cracked or slipped roof tiles visible?", weight: 3 },
  { id: 3, text: "Has your roof been inspected or repaired in the last 5 years?", weight: 2, inverse: true },
  { id: 4, text: "Do you have blocked or overflowing gutters during heavy rain?", weight: 2 },
  { id: 5, text: "Can you see daylight through your loft when looking up?", weight: 3 },
];

function getRiskLevel(score: number) {
  if (score === 0)  return { level: "Low Risk",    color: "#22c55e", msg: "Your roof appears in good condition. We still recommend an annual inspection to catch early issues." };
  if (score <= 3)   return { level: "Medium Risk",  color: "#D4A843", msg: "There are some warning signs present. A professional inspection is strongly recommended within the next 30 days." };
  return               { level: "High Risk",   color: "#C0392B", msg: "Your roof shows multiple signs of damage or neglect. We recommend you book an emergency inspection immediately." };
}

export default function RoofSafetyChecklist() {
  const [answers, setAnswers]   = useState<Record<number, boolean | null>>({});
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView }           = useInView({ triggerOnce: true, threshold: 0.15 });

  const toggle = (id: number, val: boolean) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  const score = questions.reduce((acc, q) => {
    const ans = answers[q.id];
    if (ans === null || ans === undefined) return acc;
    const positive = q.inverse ? !ans : ans;
    return acc + (positive ? q.weight : 0);
  }, 0);

  const risk = getRiskLevel(score);

  return (
    <section ref={ref} className="bg-[#1a1a1a] py-24 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Roof Health Check</p>
          <h2 className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white uppercase leading-none mb-4">
            Is Your Roof <span className="text-[#8B2635]">Safe?</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Answer 5 quick questions and we&apos;ll tell you whether your roof needs attention — completely free, no obligation.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="checklist"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-[#252525] border border-white/5 p-8 sm:p-12"
            >
              <div className="space-y-6">
                {questions.map((q, i) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="border-b border-white/5 pb-6 last:border-0 last:pb-0"
                  >
                    <p className="text-white font-medium mb-3 text-sm sm:text-base">
                      <span className="text-[#D4A843] font-black mr-2">{i + 1}.</span>
                      {q.text}
                    </p>
                    <div className="flex gap-3">
                      {["Yes", "No"].map((opt) => {
                        const val = opt === "Yes";
                        const selected = answers[q.id] === val;
                        return (
                          <button
                            key={opt}
                            onClick={() => toggle(q.id, val)}
                            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-all duration-200 border ${
                              selected
                                ? "bg-[#8B2635] border-[#8B2635] text-white"
                                : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                            }`}
                          >
                            {selected ? <FiCheckCircle /> : <FiCircle />}
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <button
                  onClick={() => setSubmitted(true)}
                  disabled={!allAnswered}
                  className={`btn-primary px-12 py-5 text-base transition-all ${
                    !allAnswered ? "opacity-40 cursor-not-allowed" : ""
                  }`}
                >
                  Check My Roof Risk
                </button>
                {!allAnswered && (
                  <p className="text-white/40 text-xs mt-3">Please answer all questions to continue</p>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#252525] border border-white/5 p-8 sm:p-12 text-center"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: risk.color + "20", border: `2px solid ${risk.color}` }}
              >
                <FiAlertTriangle size={36} style={{ color: risk.color }} />
              </div>
              <div
                className="font-display font-black text-5xl uppercase mb-3"
                style={{ color: risk.color }}
              >
                {risk.level}
              </div>
              <p className="text-white/70 max-w-md mx-auto mb-8 leading-relaxed">{risk.msg}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/free-inspection" className="btn-primary px-10 py-4">
                  Book Free Inspection
                </Link>
                <button
                  onClick={() => { setAnswers({}); setSubmitted(false); }}
                  className="btn-secondary px-10 py-4"
                >
                  Start Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
