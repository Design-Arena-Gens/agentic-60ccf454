'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const contacts = [
    {
      label: "Email",
      value: "research@cognitivehorizons.org",
      href: "mailto:research@cognitivehorizons.org",
      id: "email"
    },
    {
      label: "Scholar",
      value: "Google Scholar Profile",
      href: "https://scholar.google.com",
      id: "scholar"
    },
    {
      label: "GitHub",
      value: "Research Code",
      href: "https://github.com",
      id: "github"
    },
    {
      label: "Twitter",
      value: "@neuro_research",
      href: "https://twitter.com",
      id: "twitter"
    }
  ];

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 bg-white min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-light text-neutral-900 mb-4">
            Connect
          </h2>
          <div className="w-24 h-[1px] bg-neutral-300" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <p className="text-lg text-neutral-600 leading-relaxed font-light">
              Interested in collaboration, discussing research ideas, or exploring the boundaries of computational neuroscience? I'd love to hear from you.
            </p>

            <div className="space-y-6">
              {contacts.map((contact, index) => (
                <motion.a
                  key={contact.id}
                  href={contact.href}
                  target={contact.id !== 'email' ? '_blank' : undefined}
                  rel={contact.id !== 'email' ? 'noopener noreferrer' : undefined}
                  className="group flex items-baseline gap-6 py-3 border-b border-neutral-200 hover:border-neutral-900 transition-colors duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.4 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  onHoverStart={() => setHoveredItem(contact.id)}
                  onHoverEnd={() => setHoveredItem(null)}
                  whileHover={{ x: 4 }}
                >
                  <span className="text-sm text-neutral-500 font-medium tracking-wider uppercase w-24">
                    {contact.label}
                  </span>
                  <span className="text-neutral-900 group-hover:text-neutral-600 transition-colors duration-300">
                    {contact.value}
                  </span>
                  <motion.div
                    animate={{
                      x: hoveredItem === contact.id ? 4 : 0,
                      opacity: hoveredItem === contact.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="ml-auto text-neutral-400"
                  >
                    <svg
                      className="w-4 h-4"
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
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-neutral-100 to-neutral-200 p-12 flex items-center justify-center overflow-hidden">
              {/* Animated neural waves */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border border-neutral-300 rounded-2xl"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{
                    scale: [0.8, 1.2],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: "easeOut",
                  }}
                />
              ))}

              <div className="relative z-10 text-center space-y-4">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <svg
                    className="w-16 h-16 mx-auto text-neutral-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </motion.div>
                <p className="text-sm text-neutral-500 font-light">
                  Neural signals active
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-32 pt-8 border-t border-neutral-200 text-center"
        >
          <p className="text-sm text-neutral-400 font-light">
            © 2024 Cognitive Horizons. All research released under open access.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
