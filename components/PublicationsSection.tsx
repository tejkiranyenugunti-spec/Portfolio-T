'use client';

import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import { BookOpen, Download, ExternalLink } from 'lucide-react';

export default function PublicationsSection() {
  const { portfolio } = usePortfolio();

  if (!portfolio.publications?.length) return null;

  return (
    <section id="publications" className="section-brighten py-20 px-4 bg-black/60 text-slate-100 backdrop-blur-md">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Publications
        </motion.h2>
        <div className="space-y-6">
          {portfolio.publications.map((pub, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800 p-6 rounded-lg border border-slate-700/50 border-l-4 border-l-emerald-500"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-900/40 flex items-center justify-center">
                  <BookOpen className="text-emerald-400" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-100 mb-1">
                    {pub.title}
                  </h3>
                  {pub.year && (
                    <p className="text-sm text-slate-400 mb-2">{pub.year}</p>
                  )}
                  {pub.summary && (
                    <p className="text-slate-300 text-sm mb-4">{pub.summary}</p>
                  )}
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <Download size={16} />
                    View & download paper
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
