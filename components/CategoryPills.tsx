'use client';

import { useState } from 'react';
import { User, FileText, BookOpen, FolderKanban, Code, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface CategoryPillsProps {
  onCategoryClick?: (category: string) => void;
}

const categories = [
  { id: 'me', label: 'Me', icon: User, sectionId: 'about' },
  { id: 'resume', label: 'Resume', icon: FileText, sectionId: 'resume' },
  { id: 'publications', label: 'Publications', icon: BookOpen, sectionId: 'publications' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, sectionId: 'projects' },
  { id: 'skills', label: 'Skills', icon: Code, sectionId: 'skills' },
  { id: 'contact', label: 'Contact', icon: Mail, sectionId: 'contact' },
];

export default function CategoryPills({ onCategoryClick }: CategoryPillsProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleClick = (category: (typeof categories)[0]) => {
    setActiveCategory(category.id);
    if (onCategoryClick) {
      onCategoryClick(category.id);
    }
    const el = document.getElementById(category.sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="flex flex-wrap justify-center gap-3 mb-12 px-4"
    >
      {categories.map((category) => {
        const Icon = category.icon;
        return (
          <motion.button
            key={category.id}
            onClick={() => handleClick(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`pill-shine flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all ${
              activeCategory === category.id
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
            }`}
          >
            <Icon size={18} />
            <span className="font-medium">{category.label}</span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}
