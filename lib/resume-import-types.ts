import type { Experience, Education, SkillCategory } from './portfolio-data';

/** Data extracted from resume (partial portfolio) */
export interface ResumeImportData {
  experience?: Experience[];
  education?: Education[];
  skills?: SkillCategory[];
  about?: {
    bio?: string;
    highlights?: string[];
  };
}

export const RESUME_IMPORT_STORAGE_KEY = 'portfolio-resume-import';
