import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMG = "./assets/images/mosaic_3.jpg";

function FadeUp({ children, delay = 0, className = "" }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 1.2s ease-out, transform 1.2s ease-out",
      }}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const imgScale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const imgOpacity = useTransform(scrollY, [0, 600], [1, 1]);
  const textY = useTransform(scrollY, [0, 500], [0, -60]);
  const overlayOpacity = useTransform(scrollY, [0, 400], [0.35, 0.7]);

  const [focusedField, setFocusedField] = useState(null);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Ken Burns */}
      <motion.div
        style={{ scale: imgScale, opacity: imgOpacity }}
        className=" absolute inset-0"
      >
        <img
          src={HERO_IMG}
          alt="Napa Valley vineyard at dawn"
          className="h-full w-full object-cover animate-ken-burns"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/20 to-foreground/70"
      />

      {/* Vine decorative line */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-24 bg-background/30" />
      <div className="absolute top-[calc(50%+6rem)] left-1/2 -translate-x-1/2 w-6 h-[1px] bg-background/30" />

      {/* Hero Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        <FadeUp delay={0.3}>
          <p className="font-mono  text-[10px] md:text-[13px] tracking-[0.4em] uppercase text-background/100 mb-6 "
          style={{
              textShadow: `
      0 2px 8px rgba(0,0,0,0.8),
      0 4px 20px rgba(0,0,0,0.6),
      2px 2px 0 rgba(0,0,0,0.35)
    `,
            }}
            >
            A Luxury hotel in heart of Jammu.
          </p>
        </FadeUp>

        <FadeUp delay={0.6}>
          <h2
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-light text-background leading-[0.95] tracking-wide"
            style={{
              textShadow: `
      0 2px 8px rgba(0,0,0,0.8),
      0 4px 20px rgba(0,0,0,0.6),
      2px 2px 0 rgba(0,0,0,0.35)
    `,
            }}
          >
            Hotel
          </h2>
        </FadeUp>

        <FadeUp delay={0.9}>
          <h2
            className="font-heading italic text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-light text-background leading-[0.95] tracking-wide"
            style={{
              textShadow: `
      0 2px 8px rgba(0,0,0,0.8),
      0 4px 20px rgba(0,0,0,0.6),
      2px 2px 0 rgba(0,0,0,0.35)
    `,
            }}
          >
            grand plaza
          </h2>
        </FadeUp>

        <FadeUp delay={1.3}>
          <div className="w-16 h-[0.5px] bg-background/50 mt-8" />
        </FadeUp>
      </motion.div>

      {/* Reservation Trellis */}
      <FadeUp delay={1.6} className="absolute bottom-0 left-0 right-0 z-20">
        <div className="border-t border-background/20" />
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: "Check In", placeholder: "Select Date" },
              { label: "Check Out", placeholder: "Select Date" },
              { label: "Guests", placeholder: "2 Adults" },
            ].map((field) => (
              <div
                key={field.label}
                className="relative group cursor-pointer"
                onMouseEnter={() => setFocusedField(field.label)}
                onMouseLeave={() => setFocusedField(null)}
              >
                <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-background/50 mb-1.5">
                  {field.label}
                </p>
                <div
                  className="border-b pb-2 transition-all duration-300"
                  style={{
                    borderColor:
                      focusedField === field.label
                        ? "#F2F4F1"
                        : "rgba(242,244,241,0.2)",
                  }}
                >
                  <p className="font-body text-sm text-background/80">
                    {field.placeholder}
                  </p>
                </div>
              </div>
            ))}

            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#3a6245" }}
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-background font-mono text-[11px] tracking-[0.2em] uppercase py-3.5 px-6 col-span-2 md:col-span-1 transition-colors"
            >
              Check Availability
            </motion.button>
          </div>
        </div>
      </FadeUp>

      {/* Scroll Indicator */}
      <div className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-background/40" />
        </motion.div>
      </div>
    </section>
  );
}
