"use client";
import Link from "next/link";
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

const areas = [
  "Manchester City Centre", "Didsbury", "Chorlton", "Salford", "Trafford",
  "Stockport", "Stretford", "Wythenshawe", "Withington", "Fallowfield",
  "Hulme", "Ardwick", "Gorton", "Levenshulme", "Rusholme",
  "Old Trafford", "Urmston", "Sale", "Altrincham", "Eccles",
];

export default function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-white/5">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-[#8B2635] flex items-center justify-center">
              <span className="text-white font-display font-black text-xl">P</span>
            </div>
            <div>
              <p className="font-display font-black text-white text-lg uppercase">Pinnacle Roofing</p>
              <p className="text-[#D4A843] text-[10px] font-medium tracking-widest uppercase">Manchester</p>
            </div>
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-6">
            Manchester&apos;s most trusted roofing contractor. NFRC registered, TrustMark approved,
            fully insured with a 10-year written guarantee on all work.
          </p>
          <div className="flex gap-3">
            {[
              { icon: FiFacebook, href: "#", label: "Facebook" },
              { icon: FiInstagram, href: "#", label: "Instagram" },
              { icon: FaXTwitter, href: "#", label: "X/Twitter" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-[#8B2635] hover:border-[#8B2635] transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display font-black text-white text-lg uppercase mb-5">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { href: "/",                label: "Home" },
              { href: "/services",        label: "All Services" },
              { href: "/gallery",         label: "Project Gallery" },
              { href: "/about",           label: "About Us" },
              { href: "/free-inspection", label: "Free Inspection" },
              { href: "/emergency",       label: "Emergency Repairs" },
              { href: "/contact",         label: "Contact Us" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/50 hover:text-[#D4A843] text-sm transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-[#8B2635] inline-block" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas covered */}
        <div>
          <h3 className="font-display font-black text-white text-lg uppercase mb-5">Areas Covered</h3>
          <ul className="grid grid-cols-2 gap-1">
            {areas.slice(0, 14).map((area) => (
              <li key={area}>
                <span className="text-white/45 text-xs hover:text-white/70 transition-colors cursor-default block py-0.5">
                  {area}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-[#D4A843] text-xs mt-3 font-medium">+ All of Greater Manchester</p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-black text-white text-lg uppercase mb-5">Contact Us</h3>
          <ul className="space-y-4">
            <li>
              <a href="tel:01611234567" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                <FiPhone className="text-[#8B2635] mt-0.5 shrink-0 group-hover:text-[#D4A843] transition-colors" size={16} />
                <div>
                  <p className="font-bold text-white text-sm">0161 123 4567</p>
                  <p className="text-xs text-white/40">Mon–Fri 7am–6pm, Sat 8am–4pm</p>
                  <p className="text-xs text-[#C0392B] font-bold">24/7 Emergency Line</p>
                </div>
              </a>
            </li>
            <li>
              <a href="mailto:info@pinnacleroofingmanchester.co.uk" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors">
                <FiMail className="text-[#8B2635] mt-0.5 shrink-0" size={16} />
                <span className="text-sm break-all">info@pinnacleroofingmanchester.co.uk</span>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-white/70">
                <FiMapPin className="text-[#8B2635] mt-0.5 shrink-0" size={16} />
                <p className="text-sm">14 Trafford Industrial Estate<br />Manchester, M17 1JB</p>
              </div>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-[#8B2635]/10 border border-[#8B2635]/30">
            <p className="text-[#D4A843] text-xs font-bold uppercase tracking-wider mb-1">Free Roof Inspection</p>
            <p className="text-white/60 text-xs">No obligation, full written report. Book in 60 seconds.</p>
            <Link href="/free-inspection" className="mt-3 btn-primary text-xs px-5 py-2.5 w-full justify-center">
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>© {2024} Pinnacle Roofing Manchester Ltd. Company No. 12345678. Registered in England &amp; Wales.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms"   className="hover:text-white/60 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
