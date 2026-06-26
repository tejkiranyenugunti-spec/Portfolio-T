'use client';

import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Code } from 'lucide-react';

export default function ContactSection() {
  const { portfolio } = usePortfolio();
  return (
    <section id="contact" className="section-brighten py-20 px-4 bg-black/65 text-slate-100 backdrop-blur-md">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Get In Touch
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 shadow-lg backdrop-blur-sm"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600 rounded-full">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  className="text-lg font-medium text-slate-100 hover:text-blue-400 transition-colors"
                >
                  {portfolio.contact.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600 rounded-full">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Phone</p>
                <a
                  href={`tel:${portfolio.contact.phone}`}
                  className="text-lg font-medium text-slate-100 hover:text-blue-400 transition-colors"
                >
                  {portfolio.contact.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600 rounded-full">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className="text-lg font-medium text-slate-100">{portfolio.contact.location}</p>
              </div>
            </div>
            <div className="pt-6 border-t border-white/10">
              <p className="text-sm text-slate-400 mb-4">Connect with me</p>
              <div className="flex gap-4">
                <a
                  href={portfolio.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 text-white rounded-full hover:bg-blue-600 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href={portfolio.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 text-white rounded-full hover:bg-blue-600 transition-all"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a
                  href={portfolio.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 text-white rounded-full hover:bg-blue-600 transition-all"
                  aria-label="LeetCode"
                >
                  <Code size={24} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
