'use client';

import { useState, useEffect } from 'react';
import { Linkedin, Github, Code, Share2, Download } from 'lucide-react';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import ResumeImport from './ResumeImport';

export default function Header() {
  const { portfolio } = usePortfolio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Tej - AI Portfolio',
          text: 'Check out my AI-powered portfolio!',
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm text-gray-900'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
              <div className="relative w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
              {portfolio.personal.status}
            </span>
          </div>

          {/* Social Icons + Download Resume */}
          <div className="flex items-center gap-3">
            <a
              href={portfolio.social.linkedin || 'https://www.linkedin.com/in/tejkiran-yenugunti/'}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-colors ${isScrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
              aria-label="Open LinkedIn profile"
              onClick={(e) => {
                const url = portfolio.social.linkedin || 'https://www.linkedin.com/in/tejkiran-yenugunti/';
                if (url.startsWith('http')) {
                  e.preventDefault();
                  window.open(url, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <Linkedin size={20} />
            </a>
            <a
              href={portfolio.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-colors ${isScrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={portfolio.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-colors ${isScrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
              aria-label="LeetCode"
            >
              <Code size={20} />
            </a>
            <button
              onClick={handleShare}
              className={`p-2 transition-colors ${isScrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
              aria-label="Share"
            >
              <Share2 size={20} />
            </button>
            <ResumeImport />
            <a
              href={portfolio.personal.resume}
              download="resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-full hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </a>
          </div>
        </div>
      </div>
      {copied && (
        <div className="fixed top-20 right-4 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm">
          Link copied!
        </div>
      )}
    </motion.header>
  );
}
