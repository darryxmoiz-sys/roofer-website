"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheckCircle } from "react-icons/fi";

export default function ContactContent() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const inputClass = "w-full bg-[#1C1C1C] border border-white/10 text-white placeholder-white/30 px-4 py-3 text-sm focus:outline-none focus:border-[#8B2635] transition-colors duration-200";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <section ref={ref} className="bg-[#1a1a1a] py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
        {/* Info */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="font-display font-black text-4xl text-white uppercase mb-8">Let&apos;s Talk About Your Roof</h2>

          <div className="space-y-6 mb-10">
            {[
              { icon: FiPhone, label: "Phone", value: "0161 123 4567", href: "tel:01611234567", note: "24/7 for emergencies" },
              { icon: FiMail,  label: "Email", value: "info@pinnacleroofingmanchester.co.uk", href: "mailto:info@pinnacleroofingmanchester.co.uk", note: "We reply within 2 hours" },
              { icon: FiMapPin, label: "Address", value: "14 Trafford Industrial Estate, Manchester M17 1JB", href: null, note: null },
            ].map((c) => (
              <div key={c.label} className="flex gap-4">
                <div className="w-12 h-12 bg-[#8B2635]/10 flex items-center justify-center shrink-0">
                  <c.icon className="text-[#8B2635]" size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-0.5">{c.label}</p>
                  {c.href
                    ? <a href={c.href} className="text-white font-bold text-sm hover:text-[#D4A843] transition-colors">{c.value}</a>
                    : <p className="text-white text-sm">{c.value}</p>}
                  {c.note && <p className="text-white/40 text-xs mt-0.5">{c.note}</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div className="bg-[#252525] border border-white/5 p-6">
            <div className="flex items-center gap-3 mb-4">
              <FiClock className="text-[#D4A843]" size={18} />
              <h3 className="font-display font-black text-lg text-white uppercase">Opening Hours</h3>
            </div>
            <ul className="space-y-2 text-sm">
              {[
                { day: "Monday – Friday", hours: "7:00am – 6:00pm" },
                { day: "Saturday",        hours: "8:00am – 4:00pm" },
                { day: "Sunday",          hours: "Emergency calls only" },
              ].map((h) => (
                <li key={h.day} className="flex justify-between text-white/60">
                  <span>{h.day}</span>
                  <span className={h.day === "Sunday" ? "text-[#C0392B]" : "text-white"}>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required name="name"  placeholder="Full Name *"    value={form.name}  onChange={handleChange} className={inputClass} />
                <input required name="phone" placeholder="Phone Number *" value={form.phone} onChange={handleChange} className={inputClass} type="tel" />
              </div>
              <input required name="email" placeholder="Email Address *" value={form.email} onChange={handleChange} className={inputClass} type="email" />
              <select name="subject" value={form.subject} onChange={handleChange} className={inputClass}>
                <option value="">What can we help with?</option>
                <option>Free Roof Inspection</option>
                <option>Tile & Slate Roofing</option>
                <option>Flat Roofing</option>
                <option>Guttering & Fascias</option>
                <option>Chimney Work</option>
                <option>Emergency Repair</option>
                <option>Finance Enquiry</option>
                <option>Other</option>
              </select>
              <textarea
                required
                name="message"
                placeholder="Your message *"
                value={form.message}
                onChange={handleChange}
                rows={6}
                className={inputClass}
              />
              <button type="submit" className="btn-primary w-full justify-center text-base py-5">
                <FiSend /> Send Message
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <FiCheckCircle className="text-[#D4A843] mx-auto mb-4" size={56} />
              <h3 className="font-display font-black text-4xl text-white uppercase mb-3">Message Sent!</h3>
              <p className="text-white/60">Thanks {form.name}, we&apos;ll be in touch within 2 hours.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
