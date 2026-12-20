import { useId } from 'react';
import { siGithub, siGooglegemini } from 'simple-icons';
import cLogo from '../assets/tech-logos/c.svg';
import dockerLogo from '../assets/tech-logos/docker.svg';
import fastapiLogo from '../assets/tech-logos/fastapi.svg';
import gitLogo from '../assets/tech-logos/git.svg';
import javaLogo from '../assets/tech-logos/java.svg';
import mysqlLogo from '../assets/tech-logos/mysql.svg';
import pythonLogo from '../assets/tech-logos/python.svg';
import reactLogo from '../assets/tech-logos/react.svg';
import typescriptLogo from '../assets/tech-logos/typescript.svg';

export type TechKey =
  | 'python'
  | 'c'
  | 'mysql'
  | 'java'
  | 'git'
  | 'github'
  | 'react'
  | 'typescript'
  | 'fastapi'
  | 'gemini'
  | 'docker';

interface DeviconEntry {
  name: string;
  src: string;
  darkBoost?: boolean;
}

const DEVICON_MAP: Partial<Record<TechKey, DeviconEntry>> = {
  python: { name: 'Python', src: pythonLogo },
  c: { name: 'C', src: cLogo },
  mysql: { name: 'MySQL', src: mysqlLogo, darkBoost: true },
  java: { name: 'Java', src: javaLogo },
  git: { name: 'Git', src: gitLogo },
  react: { name: 'React', src: reactLogo },
  typescript: { name: 'TypeScript', src: typescriptLogo },
  fastapi: { name: 'FastAPI', src: fastapiLogo },
  docker: { name: 'Docker', src: dockerLogo },
};

const NAME_TO_KEY: Record<string, TechKey> = {
  python: 'python',
  'advanced python problem solving': 'python',
  c: 'c',
  mysql: 'mysql',
  java: 'java',
  git: 'git',
  github: 'github',
  react: 'react',
  typescript: 'typescript',
  fastapi: 'fastapi',
  'google gemini api': 'gemini',
  gemini: 'gemini',
  docker: 'docker',
};

export function resolveTechKey(label: string): TechKey | null {
  return NAME_TO_KEY[label.trim().toLowerCase()] ?? null;
}

interface TechLogoProps {
  tech: TechKey;
  className?: string;
}

export function TechLogo({ tech, className = 'h-5 w-5' }: TechLogoProps) {
  const gradId = useId();

  if (tech === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`${className} shrink-0`}
        fill="#F5F7FA"
        role="img"
        aria-label="GitHub logo"
      >
        <path d={siGithub.path} />
      </svg>
    );
  }

  if (tech === 'gemini') {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`${className} shrink-0`}
        role="img"
        aria-label="Google Gemini logo"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="52%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path d={siGooglegemini.path} fill={`url(#${gradId})`} />
      </svg>
    );
  }

  const entry = DEVICON_MAP[tech];
  if (!entry) return null;

  return (
    <img
      src={entry.src}
      alt={`${entry.name} logo`}
      width={24}
      height={24}
      decoding="async"
      className={`${className} shrink-0 object-contain ${
        entry.darkBoost ? 'brightness-150 saturate-125' : ''
      }`}
    />
  );
}
