import React from "react";
import Navbar from "@/components/resort/Navbar";
import Hero from "@/components/resort/Hero";
import AboutSection from "@/components/resort/AboutSection";
import RoomsSection from "@/components/resort/RoomsSection";
import Anniversary from "@/components/resort/Anniversary";
import Gallery from "@/components/resort/MakeMemories";
import Footer from "@/components/resort/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <AboutSection />
      <RoomsSection />
      <Gallery />
      <Anniversary />
      <Footer />
    </div>
  );
}