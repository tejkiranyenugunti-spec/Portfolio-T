'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { portfolioData as baseData } from '@/lib/portfolio-data';
import type { PortfolioData } from '@/lib/portfolio-data';
import type { ResumeImportData } from '@/lib/resume-import-types';
import { RESUME_IMPORT_STORAGE_KEY } from '@/lib/resume-import-types';

function loadStoredImport(): ResumeImportData | null {
  if (typeof window === 'undefined') return null;
  try {
    const s = localStorage.getItem(RESUME_IMPORT_STORAGE_KEY);
    return s ? (JSON.parse(s) as ResumeImportData) : null;
  } catch {
    return null;
  }
}

function merge(base: PortfolioData, overrides: ResumeImportData | null): PortfolioData {
  if (!overrides) return base;
  return {
    ...base,
    experience:
      overrides.experience && overrides.experience.length > 0
        ? overrides.experience
        : base.experience,
    education:
      overrides.education && overrides.education.length > 0
        ? overrides.education
        : base.education,
    skills:
      overrides.skills && overrides.skills.length > 0 ? overrides.skills : base.skills,
    about: overrides.about?.bio
      ? {
          bio: overrides.about.bio,
          highlights: overrides.about.highlights ?? base.about.highlights,
        }
      : base.about,
  };
}

type PortfolioContextValue = {
  portfolio: PortfolioData;
  resumeImport: ResumeImportData | null;
  setResumeImport: (data: ResumeImportData | null) => void;
  clearResumeImport: () => void;
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [resumeImport, setResumeImportState] = useState<ResumeImportData | null>(
    loadStoredImport
  );

  const setResumeImport = useCallback((data: ResumeImportData | null) => {
    setResumeImportState(data);
    if (data) {
      localStorage.setItem(RESUME_IMPORT_STORAGE_KEY, JSON.stringify(data));
    } else {
      localStorage.removeItem(RESUME_IMPORT_STORAGE_KEY);
    }
  }, []);

  const clearResumeImport = useCallback(() => {
    setResumeImportState(null);
    localStorage.removeItem(RESUME_IMPORT_STORAGE_KEY);
  }, []);

  const portfolio = useMemo(
    () => merge(baseData, resumeImport),
    [resumeImport]
  );

  const value = useMemo(
    () => ({
      portfolio,
      resumeImport,
      setResumeImport,
      clearResumeImport,
    }),
    [portfolio, resumeImport, setResumeImport, clearResumeImport]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    return {
      portfolio: baseData,
      resumeImport: null,
      setResumeImport: () => {},
      clearResumeImport: () => {},
    };
  }
  return ctx;
}
