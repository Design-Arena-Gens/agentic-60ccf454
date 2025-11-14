'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Research from './components/Research';
import Publications from './components/Publications';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import NeuralBackground from './components/NeuralBackground';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <CustomCursor />
      <NeuralBackground />

      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neutral-400 via-neutral-600 to-neutral-400 origin-left z-50"
        style={{ scaleX }}
      />

      <main className="relative min-h-screen">
        <Hero />
        <Research />
        <Publications />
        <Contact />
      </main>
    </>
  );
}
