'use client';

import Image from 'next/image';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import ChatWidget from './ChatWidget';
import ScrambledText from './ScrambledText';

export default function Hero() {
  const { portfolio } = usePortfolio();
  return (
    <section className="relative flex flex-col items-center justify-center pt-28 pb-10 px-4">
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center justify-center text-center">
        {/* Profile pic */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative mb-5 flex justify-center"
        >
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden ring-4 ring-white shadow-2xl bg-gradient-to-br from-blue-100 to-purple-100">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-2xl opacity-40 -z-10 scale-110" />
            <Image
              src={portfolio.personal.avatar}
              alt={portfolio.personal.name}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 640px) 96px, 112px"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-5xl font-bold mb-2"
        >
          Hey, I&apos;m {portfolio.personal.name} 👋
        </motion.h1>

        {/* Title — ScrambledText */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <ScrambledText
            radius={150}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
            style={{ fontSize: '1.125rem', color: '#d1d5db', textAlign: 'center' }}
          >
            {portfolio.personal.title}
          </ScrambledText>
        </motion.div>

        {/* Chat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full"
        >
          <ChatWidget />
        </motion.div>
      </div>
    </section>
  );
}
