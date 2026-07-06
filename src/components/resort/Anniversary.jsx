import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const WINE_CAVE_IMG = "./assets/images/mosaic-model-4.jpg";

export default function Anniversary() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -top-20 -bottom-20">
        <img
          src={WINE_CAVE_IMG}
          alt="Estate wine cave"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-background/50 mb-6">
            Hotel Grand Plaza
          </p>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-light text-background leading-[1.05] mb-6">
            Feel The Luxury
            <br />
            <em className="italic">At Hotel Grand Plaza</em>
          </h2>
          <div className="w-16 h-[0.5px] bg-background/30 mx-auto mb-8" />
          <p className="font-body text-sm md:text-[15px] text-background/60 leading-[1.8] max-w-xl mx-auto mb-10">
           Experience our world class facilities and make your stay memorable.
          </p>
          
        </motion.div>
      </div>
    </section>
  );
}