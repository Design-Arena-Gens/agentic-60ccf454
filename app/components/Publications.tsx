'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const publications = [
  {
    title: "Emergent Dynamics in Recurrent Neural Networks: A Computational Approach to Decision-Making",
    journal: "Nature Neuroscience",
    year: "2024",
    authors: "Smith, J., Chen, L., & Rodriguez, M.",
    doi: "10.1038/nn.2024.001"
  },
  {
    title: "Predictive Hierarchies: Computational Principles of Cortical Processing",
    journal: "Neuron",
    year: "2023",
    authors: "Smith, J. & Anderson, K.",
    doi: "10.1016/j.neuron.2023.05.021"
  },
  {
    title: "Attention Mechanisms in Biological and Artificial Neural Networks",
    journal: "Neural Computation",
    year: "2023",
    authors: "Smith, J., Park, S., & Liu, H.",
    doi: "10.1162/neco_a_01234"
  },
  {
    title: "Memory Replay and Consolidation: A Dynamical Systems Perspective",
    journal: "PLOS Computational Biology",
    year: "2022",
    authors: "Smith, J. & Williams, T.",
    doi: "10.1371/journal.pcbi.1009876"
  },
  {
    title: "Bayesian Inference in Neural Population Codes",
    journal: "Journal of Neuroscience",
    year: "2022",
    authors: "Chen, L., Smith, J., & Kumar, R.",
    doi: "10.1523/JNEUROSCI.2022-22"
  }
];

export default function Publications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative py-32 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-light text-neutral-900 mb-4">
            Publications
          </h2>
          <div className="w-24 h-[1px] bg-neutral-300" />
        </motion.div>

        <div className="space-y-1">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 border-b border-neutral-200 hover:bg-white transition-colors duration-300"
                whileHover={{ x: 8 }}
              >
                <div className="flex items-start justify-between gap-8">
                  <div className="flex-1 space-y-2">
                    <h3 className="text-lg font-light text-neutral-900 group-hover:text-neutral-700 transition-colors duration-300">
                      {pub.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                      <span className="font-medium">{pub.journal}</span>
                      <span>·</span>
                      <span>{pub.authors}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-neutral-400 font-light tabular-nums">
                      {pub.year}
                    </span>
                    <motion.div
                      animate={{
                        x: hoveredIndex === index ? 4 : 0,
                        opacity: hoveredIndex === index ? 1 : 0.3,
                      }}
                      transition={{ duration: 0.2 }}
                      className="text-neutral-400"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </motion.div>
                  </div>
                </div>

                {/* Animated underline */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[1px] bg-neutral-900"
                  initial={{ width: 0 }}
                  animate={{ width: hoveredIndex === index ? '100%' : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
