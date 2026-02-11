'use client';

import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Code } from 'lucide-react';

export default function ContactSection() {
  const { portfolio } = usePortfolio();
  return (
    <section id="contact" className="section-brighten py-20 px-4 bg-white/95 text-gray-900 backdrop-blur-sm">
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
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600 rounded-full">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors"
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
                <p className="text-sm text-gray-600">Phone</p>
                <a
                  href={`tel:${portfolio.contact.phone}`}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors"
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
                <p className="text-sm text-gray-600">Location</p>
                <p className="text-lg font-medium text-gray-800">{portfolio.contact.location}</p>
              </div>
            </div>
            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-4">Connect with me</p>
              <div className="flex gap-4">
                <a
                  href={portfolio.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-md"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href={portfolio.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-md"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a
                  href={portfolio.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-md"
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
