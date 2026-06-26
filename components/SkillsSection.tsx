'use client';

import { useState, useCallback, useEffect } from 'react';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import { getSkillIcon } from '@/lib/skill-icons';
import { Code } from 'lucide-react';

export default function SkillsSection() {
  const { portfolio } = usePortfolio();
  const [isPaused, setIsPaused] = useState(false);

  const handlePause = useCallback(() => {
    setIsPaused(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsPaused(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="skills"
      className={`section-brighten py-20 px-4 bg-black/60 text-slate-100 backdrop-blur-md ${!isPaused ? 'cursor-pointer' : ''}`}
      onClick={handlePause}
      onTouchStart={handlePause}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handlePause()}
      aria-label={isPaused ? 'Skills list paused. Click or touch to pause scrolling.' : 'Skills scrolling. Tap to pause and view.'}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Skills
        </motion.h2>
        {!isPaused && (
          <p className="text-center text-sm text-slate-400 mb-8">Tap to pause and view</p>
        )}
        {isPaused && (
          <p className="text-center text-sm text-blue-600 font-medium mb-8">Paused — scroll to read</p>
        )}
        <div className="space-y-6">
          {portfolio.skills.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-slate-800 p-4 rounded-lg border border-slate-700/50"
            >
              <h3 className="text-lg font-semibold mb-3 text-slate-100">{category.category}</h3>
              <div className="skills-marquee-track">
                <div
                  className={`skills-marquee-inner ${isPaused ? 'paused' : ''}`}
                  style={{ gap: '0.75rem' }}
                >
                  {[...category.skills, ...category.skills].map((skill, sIndex) => {
                    const Icon = getSkillIcon(skill);
                    return (
                      <span
                        key={`${index}-${sIndex}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-600 text-slate-200 rounded-full font-medium border border-slate-600/50 flex-shrink-0 whitespace-nowrap"
                      >
                        {Icon ? <Icon className="w-4 h-4 flex-shrink-0" /> : <Code className="w-4 h-4 flex-shrink-0 text-gray-500" />}
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
