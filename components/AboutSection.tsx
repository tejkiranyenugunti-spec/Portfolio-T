'use client';

import Image from 'next/image';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import ScrambledText from './ScrambledText';

export default function AboutSection() {
  const { portfolio } = usePortfolio();
  return (
    <section id="about" className="section-brighten py-20 px-4 bg-black/60 text-slate-100 backdrop-blur-md">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          About Me
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="prose prose-lg max-w-none"
          >
            <div className="space-y-6 mb-8">
              {portfolio.about.bio.split('\n\n').map((paragraph, i) => (
                <ScrambledText
                  key={i}
                  radius={120}
                  duration={1.0}
                  speed={0.5}
                  scrambleChars=".:"
                  style={{ fontSize: '1.125rem', lineHeight: '1.75rem', color: '#cbd5e1' }}
                >
                  {paragraph}
                </ScrambledText>
              ))}
            </div>
            <ul className="space-y-3">
              {portfolio.about.highlights.map((highlight, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-3 text-slate-300"
                >
                  <span className="text-blue-400 mt-1">•</span>
                  <span>{highlight}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-80 h-60 md:w-96 md:h-72">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-xl scale-105" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
                <Image
                  src="/tej-photo.jpg"
                  alt={portfolio.personal.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 320px, 384px"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
