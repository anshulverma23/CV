import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "FACILITIES", href: "#facilities" },
  { label: "GALLERY", href: "#gallery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Promo Banner */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-[60] bg-primary text-background overflow-hidden"
          >
            <div className="flex items-center justify-center py-2.5 px-4">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase">
                Where Comfort, Elegance, And Hospitality Meet Every Stay
                <span className="ml-2 inline-block">→</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Nav */}
      <motion.nav
        className="fixed left-0 right-0 z-50 transition-all duration-500"
        style={{ top: scrolled ? 0 : 36 }}
      >
        <motion.div
          className={`transition-all duration-500 ${
            scrolled
              ? "bg-background/90 backdrop-blur-xl shadow-[0_1px_0_0_#E2DDD3]"
              : "bg-transparent"
          }`}
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-12 py-4">
            {/* Left Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-primary ${
                    scrolled ? "text-foreground" : "text-background"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Center Logo */}
            <a href="#hero" className="absolute left-1/2 -translate-x-1/2">
              <div className="text-center">
                <h1
                  className={`font-heading text-lg md:text-xl font-light tracking-[0.15em] uppercase transition-colors duration-300 ${
                    scrolled ? "text-foreground" : "text-background"
                  }`}
                >
                  hotel
                </h1>
                <p
                  className={`font-mono text-[9px] tracking-[0.35em] uppercase transition-colors duration-300 ${
                    scrolled ? "text-foreground/60" : "text-background/70"
                  }`}
                >
                  grand plaza
                </p>
              </div>
            </a>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-6">
            
              <span
                className={`font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer hover:text-primary ${
                  scrolled ? "text-foreground" : "text-background"
                }`}
              >
                contact
              </span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-background font-mono text-[11px] tracking-[0.2em] uppercase px-6 py-2.5 hover:bg-primary/90 transition-colors"
              >
                Book Now
              </motion.button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden z-[70] transition-colors ${
                mobileOpen || scrolled ? "text-foreground" : "text-background"
              }`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[55] bg-background flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMobileOpen(false)}
                className="font-heading text-3xl font-light text-foreground tracking-wide hover:text-primary transition-colors"
              >
                {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-4 bg-primary text-background font-mono text-xs tracking-[0.2em] uppercase px-10 py-3.5"
            >
              Book Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}