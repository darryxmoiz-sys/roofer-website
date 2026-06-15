"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { href: "/",                 label: "Home" },
  { href: "/services",         label: "Services" },
  { href: "/gallery",          label: "Gallery" },
  { href: "/about",            label: "About" },
  { href: "/free-inspection",  label: "Free Inspection" },
  { href: "/emergency",        label: "Emergency" },
  { href: "/contact",          label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname                = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#1C1C1C]/98 backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        {/* Top bar */}
        <div className="bg-[#8B2635] py-1.5 px-4 flex items-center justify-between text-xs font-medium tracking-wide">
          <span className="text-white/90 hidden sm:block">
            Manchester&apos;s Most Trusted Roofers — NFRC Registered &amp; TrustMark Approved
          </span>
          <a
            href="tel:01611234567"
            className="flex items-center gap-2 text-white font-bold hover:text-[#D4A843] transition-colors"
          >
            <FiPhone size={12} />
            <span>0161 123 4567</span>
          </a>
        </div>

        {/* Main nav */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#8B2635] flex items-center justify-center">
              <span className="text-white font-display font-black text-xl leading-none">P</span>
            </div>
            <div>
              <p className="font-display font-black text-white text-lg leading-none uppercase tracking-wide">
                Pinnacle Roofing
              </p>
              <p className="text-[#D4A843] text-[10px] font-medium tracking-widest uppercase">
                Manchester
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                    pathname === link.href
                      ? "text-[#D4A843]"
                      : "text-white/80 hover:text-white"
                  } ${link.href === "/emergency"
                      ? "text-[#C0392B] hover:text-[#8B2635] font-black"
                      : ""
                  }`}
                >
                  {link.href === "/emergency" ? "🚨 " + link.label : link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/free-inspection"
              className="bg-[#D4A843] hover:bg-[#C0392B] text-[#1C1C1C] hover:text-white font-black uppercase tracking-widest text-xs px-5 py-3 transition-all duration-300"
            >
              Free Inspection
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {open ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#1C1C1C] lg:hidden flex flex-col pt-28 px-8"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block text-3xl font-display font-black uppercase tracking-wide py-2 border-b border-white/10 transition-colors ${
                      pathname === link.href ? "text-[#D4A843]" : "text-white hover:text-[#D4A843]"
                    } ${link.href === "/emergency" ? "text-[#C0392B]" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4">
              <a
                href="tel:01611234567"
                className="btn-primary justify-center text-center text-lg"
              >
                <FiPhone /> Call Now: 0161 123 4567
              </a>
              <Link
                href="/free-inspection"
                onClick={() => setOpen(false)}
                className="btn-secondary justify-center text-center text-lg"
              >
                Book Free Inspection
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
