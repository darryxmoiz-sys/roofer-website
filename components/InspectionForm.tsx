"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiCheckCircle } from "react-icons/fi";

export default function InspectionForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", postcode: "", propertyType: "", urgency: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass = "w-full bg-[#1C1C1C] border border-white/10 text-white placeholder-white/30 px-4 py-3 text-sm focus:outline-none focus:border-[#8B2635] transition-colors duration-200";

  return (
    <section className="bg-[#1a1a1a] py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {!sent ? (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div>
              <h2 className="font-display font-black text-3xl text-white uppercase mb-6">What Happens Next?</h2>
              <ol className="space-y-6">
                {[
                  { n: "01", t: "We Call You", b: "Within 2 working hours during business hours to arrange a convenient time." },
                  { n: "02", t: "We Visit",    b: "An NFRC-registered surveyor visits your property and carries out a thorough inspection." },
                  { n: "03", t: "Full Report", b: "You receive a detailed written report covering condition, risks and recommended actions." },
                  { n: "04", t: "No Pressure", b: "You choose whether to proceed. No obligation, no chasing, no hard sell." },
                ].map((step) => (
                  <li key={step.n} className="flex gap-4">
                    <span className="font-display font-black text-3xl text-[#8B2635] leading-none shrink-0">{step.n}</span>
                    <div>
                      <p className="font-bold text-white text-sm">{step.t}</p>
                      <p className="text-white/50 text-xs mt-0.5 leading-relaxed">{step.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required name="name"     placeholder="Full Name *"        value={form.name}     onChange={handleChange} className={inputClass} />
                <input required name="phone"    placeholder="Phone Number *"     value={form.phone}    onChange={handleChange} className={inputClass} type="tel" />
              </div>
              <input required name="email"   placeholder="Email Address *"     value={form.email}    onChange={handleChange} className={inputClass} type="email" />
              <input required name="address" placeholder="Property Address *"  value={form.address}  onChange={handleChange} className={inputClass} />
              <div className="grid sm:grid-cols-2 gap-4">
                <input required name="postcode" placeholder="Postcode *" value={form.postcode} onChange={handleChange} className={inputClass} />
                <select name="propertyType" value={form.propertyType} onChange={handleChange} className={inputClass}>
                  <option value="">Property Type</option>
                  <option>Semi-detached house</option>
                  <option>Detached house</option>
                  <option>Terraced house</option>
                  <option>Bungalow</option>
                  <option>Flat / apartment</option>
                  <option>Commercial property</option>
                </select>
              </div>
              <select name="urgency" value={form.urgency} onChange={handleChange} className={inputClass}>
                <option value="">How urgent is this?</option>
                <option>Emergency — active leak / damage</option>
                <option>Urgent — within 1 week</option>
                <option>Standard — within 1 month</option>
                <option>Planning ahead — no rush</option>
              </select>
              <textarea
                name="message"
                placeholder="Tell us about any concerns you have with your roof (optional)"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className={inputClass}
              />
              <button type="submit" className="btn-primary w-full justify-center text-base py-5">
                <FiSend /> Request Free Inspection
              </button>
              <p className="text-white/30 text-xs text-center">
                By submitting this form you agree to be contacted regarding your inspection request. We never share your details with third parties.
              </p>
            </form>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <FiCheckCircle className="text-[#D4A843] mx-auto mb-6" size={64} />
            <h2 className="font-display font-black text-5xl text-white uppercase mb-4">Request Received</h2>
            <p className="text-white/70 max-w-md mx-auto leading-relaxed">
              Thank you, {form.name}. We&apos;ll call you on <strong className="text-white">{form.phone}</strong> within 2 working hours to arrange your free roof inspection.
            </p>
            <p className="text-[#D4A843] text-sm mt-4 font-bold">Check your email for a confirmation.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
