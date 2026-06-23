'use client';

import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiGo,
  SiCplusplus,
  SiReact,
  SiDjango,
  SiAmazon,
  SiDocker,
  SiKubernetes,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiTensorflow,
  SiNumpy,
  SiPandas,
  SiGraphql,
  SiJenkins,
  SiGit,
  SiPrometheus,
  SiFastapi,
  SiSpringboot,
  SiNextdotjs,
  SiApachekafka,
  SiPytorch,
} from 'react-icons/si';

import { FaJava, FaMicrosoft } from 'react-icons/fa';
import { IconType } from 'react-icons';

const skillIconMap: Record<string, IconType> = {
  python: SiPython,
  java: FaJava,
  javascript: SiJavascript,
  typescript: SiTypescript,
  go: SiGo,
  'c++': SiCplusplus,
  cpp: SiCplusplus,
  react: SiReact,
  django: SiDjango,
  fastapi: SiFastapi,
  'spring boot': SiSpringboot,
  springboot: SiSpringboot,
  'next.js': SiNextdotjs,
  nextjs: SiNextdotjs,
  aws: SiAmazon,
  amazonaws: SiAmazon,
  azure: FaMicrosoft,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  kafka: SiApachekafka,
  tensorflow: SiTensorflow,
  pytorch: SiPytorch,
  numpy: SiNumpy,
  pandas: SiPandas,
  graphql: SiGraphql,
  jenkins: SiJenkins,
  git: SiGit,
  prometheus: SiPrometheus,
  sql: SiPostgresql,
  rest: SiFastapi,
  'rest apis': SiFastapi,
  llms: SiTensorflow,
  nlp: SiTensorflow,
  mlflow: SiPytorch,
  transformers: SiTensorflow,
  rag: SiTensorflow,
  'ci/cd': SiJenkins,
};

export function getSkillIcon(skillName: string): IconType | null {
  const key = skillName
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, '')
    .trim();

  if (skillIconMap[key]) return skillIconMap[key];

  const base = key.split(/[\s,/\-]+/)[0];
  return skillIconMap[base] || null;
}
