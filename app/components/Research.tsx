'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const research = [
  {
    title: "Neural Dynamics of Decision Making",
    area: "Computational Modeling",
    description: "Investigating the temporal dynamics of neural populations during perceptual decision-making tasks using recurrent neural networks and Bayesian inference.",
    year: "2024"
  },
  {
    title: "Predictive Coding in Visual Cortex",
    area: "Theoretical Neuroscience",
    description: "Exploring hierarchical predictive models and their biological implementation in cortical circuits through computational simulation and analysis.",
    year: "2023"
  },
  {
    title: "Attentional Mechanisms in Deep Networks",
    area: "Machine Learning",
    description: "Bridging biological attention with artificial neural architectures to understand selective information processing in both natural and artificial systems.",
    year: "2023"
  },
  {
    title: "Memory Consolidation Dynamics",
    area: "Systems Neuroscience",
    description: "Mathematical modeling of hippocampal replay and memory consolidation processes during sleep and rest states.",
    year: "2022"
  }
];

export default function Research() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" ref={ref} className="relative py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-light text-neutral-900 mb-4">
            Research
          </h2>
          <div className="w-24 h-[1px] bg-neutral-300" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {research.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -8 }}
              className="group relative p-8 bg-neutral-50 rounded-2xl border border-neutral-200 hover:border-neutral-300 transition-all duration-500"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-neutral-100/0 to-neutral-100/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                layoutId={`research-bg-${index}`}
              />

              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <span className="text-xs font-medium text-neutral-500 tracking-widest uppercase">
                    {item.area}
                  </span>
                  <span className="text-xs text-neutral-400">{item.year}</span>
                </div>

                <h3 className="text-2xl font-light text-neutral-900 group-hover:text-neutral-700 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-neutral-600 leading-relaxed text-sm">
                  {item.description}
                </p>

                <motion.div
                  className="w-12 h-[1px] bg-neutral-300 group-hover:w-24 transition-all duration-500"
                />
              </div>

              {/* Neural pulse effect */}
              <motion.div
                className="absolute top-8 right-8 w-2 h-2 bg-neutral-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
