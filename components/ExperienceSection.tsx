'use client';

import { useState } from 'react';
import Image from 'next/image';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { getCompanyLogoUrl, getInstitutionLogoUrl } from '@/lib/company-logos';
import type { Experience, Education } from '@/lib/portfolio-data';

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const [logoError, setLogoError] = useState(false);
  const logoUrl = getCompanyLogoUrl(exp.company);
  const showLogo = logoUrl && !logoError;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-slate-800 p-6 rounded-lg border border-slate-700/50 border-l-4 border-l-blue-500"
    >
      <div className="flex gap-4 mb-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-slate-700 flex items-center justify-center overflow-hidden">
          {showLogo ? (
            <Image
              src={logoUrl}
              alt={exp.company}
              width={48}
              height={48}
              className="object-contain p-1"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="text-lg font-bold text-blue-600">
              {exp.company.charAt(0)}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
            <h4 className="text-xl font-semibold text-slate-100">{exp.role}</h4>
            <span className="text-sm text-slate-400">{exp.duration}</span>
          </div>
          <p className="text-blue-400 font-medium">{exp.company}</p>
        </div>
      </div>
      <ul className="space-y-2">
        {exp.highlights.map((highlight, hIndex) => (
          <li key={hIndex} className="text-slate-300 flex items-start gap-2">
            <span className="text-blue-400 mt-1">•</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function EducationCard({ edu, index }: { edu: Education; index: number }) {
  const [logoError, setLogoError] = useState(false);
  const logoUrl = getInstitutionLogoUrl(edu.institution);
  const showLogo = logoUrl && !logoError;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-slate-800 p-6 rounded-lg border border-slate-700/50 border-l-4 border-l-purple-500"
    >
      <div className="flex gap-4 mb-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-slate-700 flex items-center justify-center overflow-hidden">
          {showLogo ? (
            <Image
              src={logoUrl}
              alt={edu.institution}
              width={48}
              height={48}
              className="object-contain p-1"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="text-lg font-bold text-purple-600">
              {edu.institution.charAt(0)}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
            <h4 className="text-xl font-semibold text-slate-100">{edu.degree}</h4>
            <span className="text-sm text-slate-400">{edu.year}</span>
          </div>
          <p className="text-purple-400 font-medium">{edu.institution}</p>
        </div>
      </div>
      {edu.coursework && edu.coursework.length > 0 && (
        <div className="mt-3">
          <p className="text-sm font-medium text-slate-400 mb-2">Relevant Coursework:</p>
          <div className="flex flex-wrap gap-2">
            {edu.coursework.map((course, cIndex) => (
              <span
                key={cIndex}
                className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function ExperienceSection() {
  const { portfolio } = usePortfolio();
  return (
    <section id="resume" className="section-brighten py-20 px-4 bg-black/65 text-slate-100 backdrop-blur-md">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Experience & Education
        </motion.h2>

        {/* Experience */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-8 flex items-center gap-2"
          >
            <Briefcase className="text-blue-600" size={24} />
            Experience
          </motion.h3>
          <div className="space-y-8">
            {portfolio.experience.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-8 flex items-center gap-2"
          >
            <GraduationCap className="text-purple-600" size={24} />
            Education
          </motion.h3>
          <div className="space-y-8">
            {portfolio.education.map((edu, index) => (
              <EducationCard key={index} edu={edu} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
