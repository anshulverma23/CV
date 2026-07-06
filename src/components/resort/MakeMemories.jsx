import React, { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Replace these with your actual asset paths
const image1 = './assets/images/conference2.jpg';
const image2 = './assets/images/dsc-05183.jpg';
const image3 = './assets/images/room.jpg';
const image4 = './assets/images/celeste-inside.jpg';
const image5 = './assets/images/mosaic-1.jpg';
const image6 = './assets/images/The_Sky_Affair.jpg';

const gallery = [
  {
    title: "Conference Room",
    caption: "Where Business Meets Comfort And Excellence",
    image: image1,
  },
  {
    title: "Fine Dining",
    caption: "Exquisite flavours in an elegant setting",
    image: image2,
  },
  {
    title: "Room",
    caption: "Luxury Stays Designed For Ultimate Comfort",
    image: image3,
  },
  {
    title: "Ambience",
    caption: "Elegant Spaces That Inspire Every Experience",
    image: image4,
  },
  {
    title: "Restaurant",
    caption: "Authentic Cuisine Served With Exceptional Hospitality",
    image: image5,
  },
  {
    title: "Sky Affair",
    caption: "Celebrate Special Moments Above The City",
    image: image6,
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const closeLightbox = () => setActiveIndex(null);
  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i === 0 ? gallery.length - 1 : i - 1));
  };
  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i === gallery.length - 1 ? 0 : i + 1));
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev(e);
      if (e.key === "ArrowRight") showNext(e);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-40 overflow-hidden"
      style={{
        background: "#e8e8e6",
      }}
    >

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-5">
           
             <p className="font-mono text-[12px] tracking-[0.4em] uppercase text-primary">
              Hotel Grand Plaza
            </p>
          
          </div>

         <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-light text-foreground leading-[1.1] mb-8">
              Far From Ordinary,
              <br />
              <em className="italic">Close To Perfect</em>
            </h2>

          
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {gallery.map((item, index) => (
            <div
              key={item.title}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setActiveIndex(index)}
              className={`group relative overflow-hidden cursor-pointer rounded-sm transition-all duration-700`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${index * 120}ms`,
              }}
            >
              {/* gold frame */}
              <div
                className="absolute inset-0 z-20 pointer-events-none border transition-colors duration-500"
                style={{
                  borderColor:
                    hovered === index ? "#a3833a" : "rgba(163,131,58,0.3)",
                }}
              />
              {/* corner accents */}
              {["top-2 left-2 border-t border-l", "top-2 right-2 border-t border-r", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"].map(
                (pos, i) => (
                  <span
                    key={i}
                    className={`absolute z-20 w-4 h-4 pointer-events-none transition-opacity duration-500 ${pos}`}
                    style={{
                      borderColor: "#a3833a",
                      opacity: hovered === index ? 1 : 0,
                    }}
                  />
                )
              )}

              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{
                    transform: hovered === index ? "scale(1.1)" : "scale(1)",
                  }}
                />

                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background:
                      hovered === index
                        ? "linear-gradient(to top, rgba(5,16,13,.92), rgba(5,16,13,.2))"
                        : "linear-gradient(to top, rgba(5,16,13,.7), rgba(5,16,13,.05))",
                  }}
                />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3
                    className="font-serif text-xl font-light"
                    style={{ color: "#f6ecd9" }}
                  >
                    {item.title}
                  </h3>

                  <div
                    className="h-px mt-3 transition-all duration-300"
                    style={{
                      width: hovered === index ? "70px" : "0px",
                      background: "#d4af37",
                    }}
                  />

                  <p
                    className="mt-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-300"
                    style={{
                      color: "#d4af37",
                      opacity: hovered === index ? 1 : 0,
                      transform:
                        hovered === index ? "translateY(0)" : "translateY(8px)",
                    }}
                  >
                    View Gallery →
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: "rgba(4,12,10,0.94)" }}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute top-6 right-6 md:top-8 md:right-10 p-2 rounded-full border transition-colors"
            style={{ borderColor: "rgba(212,175,55,0.4)", color: "#d4af37" }}
          >
            <X size={22} />
          </button>

          <button
            onClick={showPrev}
            aria-label="Previous image"
            className="absolute left-3 md:left-8 p-2 md:p-3 rounded-full border transition-colors"
            style={{ borderColor: "rgba(212,175,55,0.4)", color: "#d4af37" }}
          >
            <ChevronLeft size={26} />
          </button>

          <button
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-3 md:right-8 p-2 md:p-3 rounded-full border transition-colors"
            style={{ borderColor: "rgba(212,175,55,0.4)", color: "#d4af37" }}
          >
            <ChevronRight size={26} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full"
          >
            <div
              className="relative border overflow-hidden"
              style={{ borderColor: "rgba(212,175,55,0.5)" }}
            >
              <img
                src={gallery[activeIndex].image}
                alt={gallery[activeIndex].title}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
            </div>

            <div className="text-center mt-6">
              <h3
                className="font-serif text-2xl md:text-3xl font-light"
                style={{ color: "#f6ecd9" }}
              >
                {gallery[activeIndex].title}
              </h3>
              <p className="text-sm mt-2" style={{ color: "#c9c2ae" }}>
                {gallery[activeIndex].caption}
              </p>
              <p
                className="mt-3 text-[11px] tracking-[0.3em] uppercase"
                style={{ color: "#d4af37" }}
              >
                {activeIndex + 1} / {gallery.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}