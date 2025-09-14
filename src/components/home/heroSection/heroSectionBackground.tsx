"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SearchBox from "./searchBox";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
}

export default function HeroSectionBackGround() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await fetch("/api/hero-section");
        if (!res.ok) throw new Error("Failed to fetch hero");
        const data = await res.json();
        setSlides(data.slides || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchHero();
  }, []);

  useEffect(() => {
    if (slides.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [slides]);

  if (loading) {
    return (
      <section className="relative w-full h-[80vh] flex items-center justify-center bg-gray-200 animate-pulse">
        <p className="text-gray-500">Loading Hero...</p>
      </section>
    );
  }

  if (!slides.length) {
    return (
      <section className="relative w-full h-[80vh] flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No Hero Section Found</p>
      </section>
    );
  }

  return (
    <section className=" w-full h-[80vh] flex items-center justify-center overflow-hidden pb-20">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="absolute inset-0"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <Image
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/35"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* النص */}
      <div className="relative z-10 text-center text-white px-4">
        <motion.h1
          key={slides[currentIndex].title}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4 drop-shadow-lg"
        >
          {slides[currentIndex].title}
        </motion.h1>
        <motion.p
          key={slides[currentIndex].subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-lg drop-shadow"
        >
          {slides[currentIndex].subtitle}
        </motion.p>
      </div>


      {/* هنا يطلع SearchBox متراكب (absolute) */}
      <SearchBox />
    </section>
  );
}
