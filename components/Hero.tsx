'use client';

import Image from 'next/image';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';

export default function Hero() {
  const { portfolio } = usePortfolio();
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20 px-4">
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center justify-center text-center">
        {/* Profile pic - centered in the middle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative mb-8 flex justify-center"
        >
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 mx-auto rounded-full overflow-hidden ring-4 ring-white shadow-2xl bg-gradient-to-br from-blue-100 to-purple-100">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-2xl opacity-40 -z-10 scale-110" />
            <Image
              src={portfolio.personal.avatar}
              alt={portfolio.personal.name}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 208px"
            />
          </div>
        </motion.div>

        {/* Name and Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Hey, I&apos;m {portfolio.personal.name} 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-gray-300 mb-12"
        >
          {portfolio.personal.title}
        </motion.p>
      </div>
    </section>
  );
}
