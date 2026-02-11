'use client';

import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const { portfolio } = usePortfolio();
  return (
    <section id="about" className="section-brighten py-20 px-4 bg-white/95 text-gray-900 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="prose prose-lg max-w-none"
        >
          <div className="space-y-6 mb-8">
            {portfolio.about.bio.split('\n\n').map((paragraph, i) => (
              <p key={i} className="text-gray-700 text-lg leading-relaxed">
                {paragraph}
              </p>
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
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="text-blue-600 mt-1">•</span>
                <span>{highlight}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
