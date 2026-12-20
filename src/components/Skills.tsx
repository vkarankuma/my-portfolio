import { useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Braces, Code2, Cpu, Database, GitBranch, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TechLogo, resolveTechKey, type TechKey } from './TechLogo';

type FilterKey = 'all' | 'core' | 'tools_db' | 'learning';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'core', label: 'Core' },
  { key: 'tools_db', label: 'Tools & DB' },
  { key: 'learning', label: 'Learning' },
];

const CATEGORY_META: Record<
  string,
  {
    icon: ComponentType<{ className?: string }>;
    descriptor: string;
    colSpanAll: string;
  }
> = {
  programming: {
    icon: Code2,
    descriptor: 'Languages',
    colSpanAll: 'lg:col-span-6',
  },
  fundamentals: {
    icon: Cpu,
    descriptor: 'Core CS',
    colSpanAll: 'lg:col-span-6',
  },
  tools: {
    icon: GitBranch,
    descriptor: 'Version Control',
    colSpanAll: 'lg:col-span-7',
  },
  database: {
    icon: Database,
    descriptor: 'Relational DB',
    colSpanAll: 'lg:col-span-5',
  },
};

const SKILL_SUBTITLES: Record<string, string> = {
  MySQL: 'Relational queries & schema basics',
  Python: 'Scripting & problem solving',
  C: 'Structured programming basics',
  Git: 'Branching & commit workflows',
  GitHub: 'Collaboration & repositories',
};

interface BrandGlowStyle {
  glow: string;
  borderHover: string;
  iconColor?: string;
}

const BRAND_GLOWS: Partial<Record<TechKey, BrandGlowStyle>> = {
  python: {
    glow: 'radial-gradient(circle at 30% 25%, rgba(55, 118, 171, 0.42), transparent 62%), radial-gradient(circle at 75% 80%, rgba(255, 212, 59, 0.3), transparent 60%)',
    borderHover: 'hover:border-[#3776AB]/55 hover:shadow-[0_12px_28px_-14px_rgba(55,118,171,0.5)]',
  },
  c: {
    glow: 'radial-gradient(circle at 50% 45%, rgba(101, 154, 210, 0.42), transparent 68%)',
    borderHover: 'hover:border-[#659AD2]/55 hover:shadow-[0_12px_28px_-14px_rgba(101,154,210,0.45)]',
  },
  git: {
    glow: 'radial-gradient(circle at 50% 45%, rgba(240, 80, 50, 0.4), transparent 68%)',
    borderHover: 'hover:border-[#F05032]/55 hover:shadow-[0_12px_28px_-14px_rgba(240,80,50,0.45)]',
  },
  github: {
    glow: 'radial-gradient(circle at 50% 45%, rgba(226, 232, 240, 0.3), transparent 68%)',
    borderHover: 'hover:border-slate-300/45 hover:shadow-[0_12px_28px_-14px_rgba(226,232,240,0.28)]',
  },
  mysql: {
    glow: 'radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.38), rgba(0, 117, 143, 0.24) 45%, transparent 72%)',
    borderHover: 'hover:border-[#22D3EE]/55 hover:shadow-[0_12px_28px_-14px_rgba(34,211,238,0.45)]',
  },
  java: {
    glow: 'radial-gradient(circle at 50% 45%, rgba(248, 152, 32, 0.42), transparent 68%)',
    borderHover: 'hover:border-[#F89820]/55 hover:shadow-[0_12px_28px_-14px_rgba(248,152,32,0.48)]',
  },
};

const CONCEPT_GLOW_CYAN: BrandGlowStyle = {
  glow: 'radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.34), transparent 68%)',
  borderHover: 'hover:border-[#22D3EE]/45 hover:shadow-[0_12px_28px_-14px_rgba(34,211,238,0.35)]',
};

const CONCEPT_GLOW_VIOLET: BrandGlowStyle = {
  glow: 'radial-gradient(circle at 50% 45%, rgba(139, 92, 246, 0.38), transparent 68%)',
  borderHover: 'hover:border-[#8B5CF6]/50 hover:shadow-[0_12px_28px_-14px_rgba(139,92,246,0.4)]',
};

interface LearningCardMeta {
  number: string;
  title: string;
  status: 'Practicing' | 'Exploring';
  note: string;
}

const LEARNING_DETAILS: Record<string, LearningCardMeta> = {
  Java: {
    number: '01',
    title: 'Java',
    status: 'Practicing',
    note: 'Core syntax, OOP fundamentals, and problem solving.',
  },
  'Advanced Python Problem Solving': {
    number: '02',
    title: 'Advanced Python Problem Solving',
    status: 'Practicing',
    note: 'Cleaner logic, edge cases, and algorithmic thinking.',
  },
  'Data Structures and Algorithms': {
    number: '03',
    title: 'Data Structures and Algorithms',
    status: 'Practicing',
    note: 'Arrays, trees, graphs, and independent problem solving.',
  },
  'Database Management Concepts': {
    number: '04',
    title: 'Database Management Concepts',
    status: 'Exploring',
    note: 'SQL queries, schema design, and relational concepts.',
  },
};

const EASE = [0.16, 1, 0.3, 1] as const;

function getBrandStyle(label: string): BrandGlowStyle {
  const techKey = resolveTechKey(label);
  if (techKey && BRAND_GLOWS[techKey]) {
    return BRAND_GLOWS[techKey]!;
  }
  const lower = label.toLowerCase();
  if (lower.includes('database')) return CONCEPT_GLOW_CYAN;
  return CONCEPT_GLOW_VIOLET;
}

function SkillItemIcon({ label }: { label: string }) {
  const techKey = resolveTechKey(label);
  const brand = getBrandStyle(label);

  if (techKey) {
    return (
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.11] bg-[#0B101D]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:h-14 sm:w-14">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 opacity-65 blur-md transition-opacity duration-300 group-hover/item:opacity-100"
          style={{ background: brand.glow }}
        />
        <span className="relative z-10 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/item:scale-[1.08]">
          <TechLogo tech={techKey} className="h-7 w-7 sm:h-8 sm:w-8" />
        </span>
      </span>
    );
  }

  const lower = label.toLowerCase();
  const Icon = lower.includes('database')
    ? Database
    : lower.includes('data structures')
      ? Layers
      : Braces;
  const iconAccent = lower.includes('database') ? 'text-[#22D3EE]' : 'text-[#A78BFA]';

  return (
    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.11] bg-[#0B101D]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:h-14 sm:w-14">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 opacity-60 blur-md transition-opacity duration-300 group-hover/item:opacity-100"
        style={{ background: brand.glow }}
      />
      <Icon
        className={`relative z-10 h-6 w-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/item:scale-[1.08] sm:h-7 sm:w-7 ${iconAccent}`}
        aria-hidden="true"
      />
    </span>
  );
}

export function Skills() {
  const { heading, subtitle, categories, currentlyLearningHeading, currentlyLearning } =
    portfolioData.skills;
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  // Row 1: Programming | Computer Science Fundamentals
  // Row 2: Development Tools | Database
  const orderedCategories = [categories[0], categories[2], categories[3], categories[1]];

  const visibleCategories =
    activeFilter === 'all'
      ? orderedCategories
      : activeFilter === 'core'
        ? orderedCategories.filter((c) => c.id === 'programming' || c.id === 'fundamentals')
        : activeFilter === 'tools_db'
          ? orderedCategories.filter((c) => c.id === 'tools' || c.id === 'database')
          : [];

  const showLearning = activeFilter === 'all' || activeFilter === 'learning';

  const categoryGridClass =
    activeFilter === 'all'
      ? 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12'
      : activeFilter === 'tools_db'
        ? 'grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]'
        : 'grid grid-cols-1 gap-5 md:grid-cols-2';

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0D1220]/40 px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading + Interactive Pill Filter Tabs */}
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">03</p>
              <h2
                id="skills-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
              >
                {heading}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#9CA3AF] sm:text-base">
                {subtitle}
              </p>
            </div>

            {/* Interactive Pill Filter Tabs with Smooth Sliding Indicator */}
            <div
              role="tablist"
              aria-label="Filter technical skills"
              className="inline-flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/[0.09] bg-[#080B12]/85 p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:text-[13px] ${
                      isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-[#F5F7FA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#0891B2] shadow-[0_6px_18px_-6px_rgba(34,211,238,0.45)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Filtered Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="mt-10"
          >
            {visibleCategories.length > 0 && (
              <div className={categoryGridClass}>
                {visibleCategories.map((category) => {
                  const meta = CATEGORY_META[category.id] ?? {
                    icon: Code2,
                    descriptor: 'Skills',
                    colSpanAll: 'lg:col-span-6',
                  };
                  const Icon = meta.icon;
                  const isSingleItem = category.items.length === 1;

                  return (
                    <div
                      key={category.id}
                      className={`group flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#111827]/72 p-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/[0.16] sm:p-6 ${
                        activeFilter === 'all' ? meta.colSpanAll : ''
                      }`}
                    >
                      {/* Category Header with Descriptor Pill */}
                      <div className="flex items-start justify-between gap-3 border-b border-white/[0.07] pb-3.5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-[17px] font-semibold tracking-tight text-[#F5F7FA] sm:text-lg">
                              {category.title}
                            </h3>
                            <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#080B12]/70 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#9CA3AF]">
                              {meta.descriptor}
                            </span>
                          </div>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1220] text-[#9CA3AF] transition-colors duration-200 group-hover:border-[#8B5CF6]/35 group-hover:text-[#22D3EE]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      {/* Inner Skill Tiles — compact & proportional */}
                      <div
                        className={`mt-4 grid flex-1 gap-3 ${
                          isSingleItem
                            ? 'grid-cols-1'
                            : 'grid-cols-1 sm:grid-cols-2'
                        }`}
                      >
                        {category.items.map((skill) => {
                          const brand = getBrandStyle(skill);
                          const subtitleNote = SKILL_SUBTITLES[skill];

                          return (
                            <div
                              key={skill}
                              className={`group/item flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B101B]/85 px-4 py-3.5 backdrop-blur-sm transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-[#101829] ${brand.borderHover}`}
                            >
                              <SkillItemIcon label={skill} />
                              <div className="min-w-0">
                                <p className="text-[14.5px] font-semibold leading-snug text-[#F0F4F8] transition-colors duration-200 group-hover/item:text-white sm:text-[15px]">
                                  {skill}
                                </p>
                                {subtitleNote && (
                                  <p className="mt-0.5 text-xs leading-snug text-[#9CA3AF]">
                                    {subtitleNote}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Upgraded Currently Learning Cards (01–04) */}
            {showLearning && (
              <div
                className={
                  activeFilter === 'all' ? 'mt-12 border-t border-white/[0.08] pt-10' : ''
                }
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F7FA]">
                    {currentlyLearningHeading}
                  </h3>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {currentlyLearning.map((topic, idx) => {
                    const brand = getBrandStyle(topic);
                    const detail = LEARNING_DETAILS[topic] ?? {
                      number: `0${idx + 1}`,
                      title: topic,
                      status: 'Exploring' as const,
                      note: 'Actively building foundational understanding.',
                    };
                    const isPracticing = detail.status === 'Practicing';

                    return (
                      <motion.div
                        key={topic}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.24, ease: EASE }}
                        className={`bg-card-diagonal group/item relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1322]/90 p-5 transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-5.5 ${brand.borderHover}`}
                      >
                        {/* Subtle ambient corner wash */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover/item:opacity-50"
                          style={{ background: brand.glow }}
                        />

                        {/* Top Row: Brand-Glowing Icon + Number & Minimal Status Pill */}
                        <div className="relative flex items-start justify-between gap-3">
                          <SkillItemIcon label={topic} />
                          <div className="flex flex-col items-end gap-1.5 pt-0.5">
                            <span className="font-mono text-xs font-medium tabular-nums text-[#9CA3AF] transition-colors duration-200 group-hover/item:text-[#F5F7FA]">
                              {detail.number}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${
                                isPracticing
                                  ? 'border-[#22D3EE]/30 bg-[#22D3EE]/[0.08] text-[#67E8F9]'
                                  : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/[0.1] text-[#C4B5FD]'
                              }`}
                            >
                              {detail.status}
                            </span>
                          </div>
                        </div>

                        {/* Middle: Bold Topic Title */}
                        <h4 className="relative mt-4 font-display text-[16px] font-semibold leading-snug tracking-tight text-[#F5F7FA] transition-colors duration-200 group-hover/item:text-white">
                          {detail.title}
                        </h4>

                        {/* Bottom: Concise 1-Line Honest Focus Note */}
                        <p className="relative mt-2 text-[13px] leading-relaxed text-[#9CA3AF]">
                          {detail.note}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
