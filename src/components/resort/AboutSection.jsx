import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const POOL_IMG = "./assets/images/banner.jpg";
const GRAPE_IMG = "./assets/images/room.jpg";

export default function AboutSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={sectionRef} className="py-24 md:py-40 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Text */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <p className="font-mono text-[12px] tracking-[0.4em] uppercase text-primary mb-6">
              Hotel Grand Plaza
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-light text-foreground leading-[1.1] mb-8">
              Far From Ordinary,
              <br />
              <em className="italic">Close To Perfect</em>
            </h2>
            <div className="w-12 h-[0.5px] bg-primary/40 mb-8" />
            <p className="font-body text-[17px] text-foreground/60 leading-[1.8] mb-8">
              Located in the heart of Jammu on B.C. Road near the main bus
              stand, Grand Plaza Hotel blends sophisticated luxury with
              exceptional hospitality. Our thoughtfully designed rooms,
              fine-dining experiences, rooftop views, and personalized service
              create memorable stays for both business and leisure travelers.
            </p>
          
            <motion.a
              href="#rooms"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-3 group"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary">
                Browse Rooms
              </span>
              <span className="text-primary transition-transform group-hover:translate-x-1">
                →
              </span>
            </motion.a>
          </motion.div>

          {/* Right Images - Staggered */}
          <div className="lg:col-span-7 relative">
            <motion.div style={{ y: imgY }} className="relative">
              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                animate={
                  inView ? { opacity: 1, clipPath: "inset(0 0 0 0)" } : {}
                }
                transition={{ duration: 1.2, delay: 0.2 }}
                className="relative overflow-hidden"
              >
                <img
                  src={POOL_IMG}
                  alt="Resort infinity pool overlooking Napa Valley"
                  className="w-full aspect-[16/10] object-cover"
                />
              </motion.div>

              {/* Overlapping smaller image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.6 }}
                className="absolute -bottom-12 -left-4 md:-left-12 w-40 md:w-56 shadow-2xl"
              >
                <img
                  src={GRAPE_IMG}
                  alt="Vineyard grape closeup"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 ring-[4px] ring-background" />
              </motion.div>
             
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
