import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const SUITE_IMG = "./assets/images/Club_room.jpg";
const BATH_IMG = "./assets/images/gym-3.jpg";
const LIVING_IMG = "./assets/images/conference2.jpg";

const rooms = [
  {
    name: "Luxury Rooms",
    description: "Experience elegant luxury rooms featuring sophisticated interiors, premium comfort, panoramic views, and exceptional personalized hospitality.",
    image: SUITE_IMG,
    
  },
  {
    name: "Fitness Center",
    description: "Stay energized in our modern fitness centre featuring premium equipment, spacious interiors, and a motivating atmosphere.",
    image: BATH_IMG,
    
  },
  {
    name: "Conference Rooms",
    description: "Host successful meetings in our sophisticated conference rooms equipped with modern technology and professional business amenities.",
    image: LIVING_IMG,
    
  },
];

export default function RoomsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeRoom, setActiveRoom] = useState(0);

  return (
    <section id="rooms" ref={sectionRef} className="bg-foreground  py-24 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <p className="font-mono text-[12px] tracking-[0.4em] uppercase text-background/40 mb-4">
           Hotel Grand Plaza
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-background leading-[1.05]">
            Grand Plaza
            <br />
            <em className="italic">Features</em>
          </h2>
          <div className="w-full h-[0.5px] bg-secondary mt-10" />
        </motion.div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Left - Room Details (Fixed on desktop) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32  space-y-8">
              {rooms.map((room, i) => (
                <motion.button
                  key={room.name}
                  onClick={() => setActiveRoom(i)}
                  className={`text-left w-full group transition-all duration-500 pb-6 border-b ${
                    activeRoom === i
                      ? "border-primary/40"
                      : "border-secondary hover:border-foreground/20"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3
                      className={`font-heading  text-xl md:text-2xl font-light transition-colors ${
                        activeRoom === i ? "text-background" : "text-background/40"
                      }`}
                    >
                      {room.name}
                    </h3>
                    <span
                      className={`font-mono text-[10px] transition-colors ${
                        activeRoom === i ? "text-background/50" : "text-primary"
                      }`}
                    >
                      0{i + 1}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {activeRoom === i && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <p className="font-body text-sm text-background/50 leading-relaxed mb-3">
                          {room.description}
                        </p>
                       
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}

             
            </div>
          </div>

          {/* Right - Room Images */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoom}
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="relative group overflow-hidden"
              >
                <img
                  src={rooms[activeRoom].image}
                  alt={rooms[activeRoom].name}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                {/* Quick Book hover overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500 flex items-end justify-end p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <button className="bg-primary text-background font-mono text-[10px] tracking-[0.2em] uppercase px-6 py-3">
                      Quick Book
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Room thumbnails */}
            <div className="flex gap-3 mt-4">
              {rooms.map((room, i) => (
                <button
                  key={i}
                  onClick={() => setActiveRoom(i)}
                  className={`relative overflow-hidden transition-all duration-300 ${
                    activeRoom === i
                      ? "ring-1 ring-primary/50 opacity-100"
                      : "opacity-40 hover:opacity-70"
                  }`}
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-20 h-14 md:w-24 md:h-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}