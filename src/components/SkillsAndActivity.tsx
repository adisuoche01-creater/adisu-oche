import { useMemo, useState } from 'react';
import {
  Activity,
  BookMarked,
  ExternalLink,
  Flame,
  GitBranch,
  GitCommitHorizontal,
  Search,
  Star,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  GITHUB_ACTIVITY,
  GITHUB_LANGUAGES,
  GITHUB_PROFILE_STATS,
  type ContributionDay,
} from '../data/githubActivity';
import { PROFILE, SKILL_CATEGORIES, type SkillCategoryKey } from '../data/portfolioData';
import type { TranslationContent } from '../data/translations';

interface SkillsAndActivityProps {
  t: TranslationContent;
}

export function SkillsAndActivity({ t }: SkillsAndActivityProps) {
  const [selectedSkillCat, setSelectedSkillCat] = useState<SkillCategoryKey>('languages');
  const [skillQuery, setSkillQuery] = useState('');
  const [ghPeriod, setGhPeriod] = useState<'last' | '2026'>('last');
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);

  const categoryAverages = useMemo(() => {
    return SKILL_CATEGORIES.map((cat) => {
      const avg = cat.items.reduce((acc, item) => acc + item.level, 0) / cat.items.length;
      return { key: cat.key, avg: Math.round(avg), count: cat.items.length };
    });
  }, []);

  const radarPoints = useMemo(() => {
    const n = categoryAverages.length;
    const pt = (index: number, value: number): [number, number] => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / n;
      const radius = (92 * value) / 100;
      return [150 + Math.cos(angle) * radius, 150 + Math.sin(angle) * radius];
    };
    return { pt, n };
  }, [categoryAverages]);

  const activeCategoryData =
    SKILL_CATEGORIES.find((cat) => cat.key === selectedSkillCat) ?? SKILL_CATEGORIES[0];

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    if (!q) return activeCategoryData.items;
    return SKILL_CATEGORIES.flatMap((cat) => cat.items).filter((item) =>
      item.name.toLowerCase().includes(q)
    );
  }, [activeCategoryData, skillQuery]);

  const activeCategoryAverage = useMemo(() => {
    const sum = activeCategoryData.items.reduce((acc, item) => acc + item.level, 0);
    return Math.round(sum / activeCategoryData.items.length);
  }, [activeCategoryData]);

  const getProficiencyLabel = (level: number) => {
    if (level >= 90) return t.skills.levels.expert;
    if (level >= 80) return t.skills.levels.advanced;
    if (level >= 70) return t.skills.levels.proficient;
    return t.skills.levels.intermediate;
  };

  // GitHub Contribution Metrics
  const ghStats = useMemo(() => {
    const days = GITHUB_ACTIVITY[ghPeriod];
    const firstDayOffset = new Date(`${days[0][0]}T00:00:00`).getDay();
    let total = 0;
    let activeDays = 0;
    let currentStreak = 0;
    let longestStreak = 0;

    days.forEach(([, count]) => {
      total += count;
      if (count > 0) {
        activeDays += 1;
        currentStreak += 1;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    });

    const monthMarkers: { label: string; weekIndex: number }[] = [];
    let lastMonth = -1;
    let lastWeekIndex = -4;
    days.forEach(([dateStr], index) => {
      const date = new Date(`${dateStr}T00:00:00Z`);
      const month = date.getUTCMonth();
      const weekIndex = Math.floor((index + firstDayOffset) / 7);
      if (month !== lastMonth && date.getUTCDate() <= 7) {
        if (weekIndex - lastWeekIndex >= 3) {
          monthMarkers.push({
            label: t.github.monthsShort[month] ?? '',
            weekIndex,
          });
          lastWeekIndex = weekIndex;
        }
        lastMonth = month;
      }
    });

    return { days, firstDayOffset, total, activeDays, longestStreak, monthMarkers };
  }, [ghPeriod, t.github.monthsShort]);

  const periodText = ghPeriod === 'last' ? t.github.periodLast : t.github.period2026;

  const getCellColorClass = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-[#eadca8] dark:bg-[#4c3f14]';
      case 2:
        return 'bg-[#dfc15b] dark:bg-[#7d661a]';
      case 3:
        return 'bg-[#c49a16] dark:bg-[#b89422]';
      case 4:
        return 'bg-[#9a7b0a] dark:bg-[#f2cc4b]';
      default:
        return 'bg-neutral-200/80 dark:bg-[#17171d]';
    }
  };

  return (
    <section id="skills" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
          {t.skills.kicker}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
          {t.skills.headingLead}{' '}
          <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.skills.headingAccent}</em>
        </h2>
        <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
          {t.skills.subtitle}
        </p>

        {/* Radar Chart + Domain Averages */}
        <div className="mt-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-center">
          <div className="flex justify-center">
            <svg
              viewBox="-25 0 350 300"
              className="w-[280px] sm:w-[300px] h-auto text-neutral-700 dark:text-neutral-300"
              role="img"
              aria-label={t.skills.radarHeading}
            >
              {[25, 50, 75, 100].map((ringVal) => (
                <polygon
                  key={ringVal}
                  points={categoryAverages
                    .map((_, i) => radarPoints.pt(i, ringVal).join(','))
                    .join(' ')}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity={0.18}
                />
              ))}
              {categoryAverages.map((_, i) => {
                const [x2, y2] = radarPoints.pt(i, 100);
                return (
                  <line
                    key={i}
                    x1={150}
                    y1={150}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeOpacity={0.18}
                  />
                );
              })}
              <polygon
                points={categoryAverages
                  .map((c, i) => radarPoints.pt(i, c.avg).join(','))
                  .join(' ')}
                fill="rgba(212,180,63,0.26)"
                stroke="#d4b43f"
                strokeWidth={2}
              />
              {categoryAverages.map((c, i) => {
                const [cx, cy] = radarPoints.pt(i, c.avg);
                const isSelected = c.key === selectedSkillCat && !skillQuery.trim();
                return (
                  <g
                    key={c.key}
                    role="button"
                    tabIndex={0}
                    aria-label={t.skills.categories[c.key]}
                    onClick={() => {
                      setSelectedSkillCat(c.key);
                      setSkillQuery('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSkillCat(c.key);
                        setSkillQuery('');
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle cx={cx} cy={cy} r={14} fill="transparent" />
                    {isSelected && (
                      <circle cx={cx} cy={cy} r={8} fill="#d4b43f" fillOpacity={0.28} />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 5.5 : 4}
                      fill={isSelected ? '#e8c94a' : '#d4b43f'}
                    />
                  </g>
                );
              })}
              {categoryAverages.map((c, i) => {
                const [tx, ty] = radarPoints.pt(i, 130);
                const isSelected = c.key === selectedSkillCat && !skillQuery.trim();
                return (
                  <text
                    key={c.key}
                    x={tx}
                    y={ty}
                    fontSize={11}
                    fontWeight={isSelected ? 700 : 400}
                    fill={isSelected ? '#d4b43f' : 'currentColor'}
                    textAnchor="middle"
                    onClick={() => {
                      setSelectedSkillCat(c.key);
                      setSkillQuery('');
                    }}
                    className="font-mono-num cursor-pointer select-none"
                  >
                    {t.skills.radarShortLabels[c.key]}
                  </text>
                );
              })}
            </svg>
          </div>

          <div>
            <span className="block text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
              {t.skills.radarKicker}
            </span>
            <h3 className="font-display text-2xl font-semibold text-neutral-950 dark:text-[#f2efe6] mt-1 mb-5">
              {t.skills.radarHeading}
            </h3>
            <div className="space-y-3">
              {categoryAverages.map((cat) => {
                const isSelected = cat.key === selectedSkillCat && !skillQuery.trim();
                return (
                  <button
                    key={cat.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedSkillCat(cat.key);
                      setSkillQuery('');
                    }}
                    className={`w-full text-left rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#9a7b0a] dark:border-[#d4b43f] bg-[#d4b43f]/10 dark:bg-[#d4b43f]/10'
                        : 'border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/70 dark:bg-[#131318] hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-sm font-medium mb-2">
                      <span className="text-neutral-900 dark:text-neutral-100">
                        {t.skills.categories[cat.key]}
                      </span>
                      <span className="font-mono-num text-[#9a7b0a] dark:text-[#d4b43f] font-semibold">
                        {cat.avg}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#9a7b0a] dark:bg-[#d4b43f] transition-all duration-300"
                        style={{ width: `${cat.avg}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t.skills.headingAccent}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-100 dark:bg-[#111115] border border-neutral-200 dark:border-neutral-800"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const active = cat.key === selectedSkillCat && !skillQuery.trim();
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedSkillCat(cat.key);
                    setSkillQuery('');
                  }}
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#9a7b0a] dark:text-[#d4b43f]'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-cat-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-white dark:bg-[#1d1d24] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.skills.categories[cat.key]}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder={t.skills.searchPlaceholder}
              aria-label={t.skills.searchPlaceholder}
              className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111115] text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
            />
            {skillQuery && (
              <button
                type="button"
                onClick={() => setSkillQuery('')}
                aria-label={t.projects.clearFilters}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Domain Mastery Summary Bar */}
        {!skillQuery.trim() && (
          <div className="mt-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-neutral-950 dark:text-[#f2efe6]">
                {t.skills.categories[selectedSkillCat]} · {t.skills.domainMasterySuffix}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {t.skills.domainMasterySummary(activeCategoryData.items.length)}
              </div>
            </div>
            <div className="sm:w-64">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-neutral-500 dark:text-neutral-400">{t.skills.averageLevelLabel}</span>
                <span className="font-mono-num font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                  {activeCategoryAverage}% {t.skills.masteryUnit}
                </span>
              </div>
              <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#9a7b0a] dark:bg-[#d4b43f] transition-all duration-300"
                  style={{ width: `${activeCategoryAverage}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="mt-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
            <p>{t.skills.emptyState}</p>
            <button
              type="button"
              onClick={() => setSkillQuery('')}
              className="mt-4 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer"
            >
              {t.projects.clearFilters}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-sm text-neutral-950 dark:text-neutral-100">
                    {skill.name}
                  </span>
                  <span className="font-mono-num text-sm font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                    {skill.level}%
                  </span>
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-3">
                  {getProficiencyLabel(skill.level)}
                </div>
                <div className="h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#9a7b0a] dark:bg-[#d4b43f]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GitHub Activity & Contributions */}
        <div className="mt-16 pt-12 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-1.5">
                {t.github.kicker}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-[#f2efe6] text-balance">
                {t.github.headingLead}{' '}
                <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.github.headingAccent}</em>
              </h3>
              <p className="text-xs sm:text-sm font-mono-num text-neutral-500 dark:text-neutral-400 mt-1.5">
                {t.github.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex items-center p-1 rounded-xl bg-neutral-100 dark:bg-[#111116] border border-neutral-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => setGhPeriod('last')}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    ghPeriod === 'last'
                      ? 'text-[#9a7b0a] dark:text-[#d4b43f]'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {ghPeriod === 'last' && (
                    <motion.span
                      layoutId="gh-period-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-white dark:bg-[#1d1d24] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.github.periodLast}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGhPeriod('2026')}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    ghPeriod === '2026'
                      ? 'text-[#9a7b0a] dark:text-[#d4b43f]'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {ghPeriod === '2026' && (
                    <motion.span
                      layoutId="gh-period-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-white dark:bg-[#1d1d24] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.github.period2026}</span>
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] whitespace-nowrap shrink-0 transition-colors"
              >
                <GitBranch className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                <span>{t.github.viewGithub}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4 Metric Cards matching reference layout (scaled to 9 repositories) */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Total Repositories */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white dark:bg-[#0d0d11] p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 transition-colors">
              <div className="min-w-0">
                <div className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
                  {t.github.stats.reposLabel}
                </div>
                <div className="font-display text-3xl sm:text-[34px] font-bold text-neutral-950 dark:text-white tabular-nums leading-none mt-2.5">
                  {GITHUB_PROFILE_STATS.totalRepos}
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                  <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.github.stats.reposSub}</span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
              >
                <BookMarked className="w-5 h-5" />
              </div>
            </div>

            {/* 2. GitHub Followers & Stars */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white dark:bg-[#0d0d11] p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 transition-colors">
              <div className="min-w-0">
                <div className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
                  {t.github.stats.followersLabel}
                </div>
                <div className="font-display text-3xl sm:text-[34px] font-bold text-neutral-950 dark:text-white tabular-nums leading-none mt-2.5">
                  {GITHUB_PROFILE_STATS.followers}
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-mono-num text-neutral-600 dark:text-neutral-400">
                  <Star className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f] shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.github.stats.starsSub(GITHUB_PROFILE_STATS.stars)}</span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
              >
                <Users className="w-5 h-5" />
              </div>
            </div>

            {/* 3. Annual Contributions */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white dark:bg-[#0d0d11] p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 transition-colors">
              <div className="min-w-0">
                <div className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
                  {t.github.stats.contributionsLabel}
                </div>
                <div className="font-display text-3xl sm:text-[34px] font-bold text-[#9a7b0a] dark:text-[#d4b43f] tabular-nums leading-none mt-2.5">
                  {ghStats.total}
                </div>
                <div className="mt-3 text-xs font-mono-num text-neutral-600 dark:text-neutral-400 truncate">
                  {t.github.stats.acrossActiveDays(ghStats.activeDays)}
                </div>
              </div>
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
              >
                <GitCommitHorizontal className="w-5 h-5" />
              </div>
            </div>

            {/* 4. Longest Streak */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white dark:bg-[#0d0d11] p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 transition-colors">
              <div className="min-w-0">
                <div className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
                  {t.github.stats.streakLabel}
                </div>
                <div className="font-display text-3xl sm:text-[34px] font-bold text-neutral-950 dark:text-white tabular-nums leading-none mt-2.5">
                  {ghStats.longestStreak}{' '}
                  <span className="font-mono-num text-sm font-normal text-neutral-500 dark:text-neutral-400">
                    {t.github.stats.streakUnit}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                  <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.github.stats.streakSub}</span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
              >
                <Flame className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Contribution Heatmap + Language Bar + Featured Repos Card */}
          <div className="mt-4 rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white dark:bg-[#0d0d11] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2 font-mono-num">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#9a7b0a] dark:bg-[#f2cc4b] shrink-0"
                />
                <span className="font-semibold text-[#9a7b0a] dark:text-[#f2cc4b]">
                  {t.github.contributionsSummary(ghStats.total, periodText)}
                </span>
                <span className="text-neutral-500 dark:text-neutral-400 text-xs">
                  {hoveredDay
                    ? `· ${hoveredDay[0]} — ${hoveredDay[1]} ${t.github.contributionsUnit}`
                    : `(${t.github.hoverHint})`}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
                <span>{t.github.lessLabel}</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-3.5 h-3.5 rounded-[3px] border border-black/5 dark:border-white/5 ${getCellColorClass(lvl)}`}
                  />
                ))}
                <span>{t.github.moreLabel}</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-flex gap-3 min-w-max">
                {/* Day labels */}
                <div className="grid grid-rows-7 gap-[4px] pt-6 text-[11px] font-mono-num text-neutral-500 dark:text-neutral-400 pr-1">
                  <span />
                  <span className="leading-[13px]">{t.github.daysShort[0]}</span>
                  <span />
                  <span className="leading-[13px]">{t.github.daysShort[1]}</span>
                  <span />
                  <span className="leading-[13px]">{t.github.daysShort[2]}</span>
                  <span />
                </div>

                <div>
                  {/* Month row */}
                  <div className="relative h-6 text-[11px] font-mono-num text-neutral-500 dark:text-neutral-400">
                    {ghStats.monthMarkers.map((marker, idx) => (
                      <span
                        key={`${marker.label}-${idx}`}
                        className="absolute top-0 whitespace-nowrap"
                        style={{ left: `${marker.weekIndex * 17}px` }}
                      >
                        {marker.label}
                      </span>
                    ))}
                  </div>

                  {/* Cells */}
                  <div className="grid grid-rows-7 grid-flow-col gap-[4px]">
                    {Array.from({ length: ghStats.firstDayOffset }).map((_, emptyIdx) => (
                      <span key={`empty-${emptyIdx}`} className="w-[13px] h-[13px]" />
                    ))}
                    {ghStats.days.map((day) => {
                      const [dateStr, count, level] = day;
                      const isHovered = hoveredDay?.[0] === dateStr;
                      return (
                        <button
                          key={dateStr}
                          type="button"
                          onClick={() => setHoveredDay((prev) => (prev?.[0] === dateStr ? null : day))}
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          onBlur={() => setHoveredDay(null)}
                          title={`${count} ${t.github.contributionsUnit} — ${dateStr}`}
                          aria-label={`${dateStr}: ${count} ${t.github.contributionsUnit}`}
                          className={`w-[13px] h-[13px] rounded-[3px] transition-transform duration-150 focus:outline-none cursor-pointer ${getCellColorClass(
                            level
                          )} ${isHovered ? 'scale-125 ring-2 ring-[#9a7b0a] dark:ring-[#f2cc4b] z-10' : 'hover:scale-125'}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Language Stack Bar & Repository Links */}
            <div className="mt-6 pt-5 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex-1 min-w-0 max-w-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num mb-2.5">
                  <span className="text-neutral-600 dark:text-neutral-400">
                    {t.github.languagesHeading}
                  </span>
                  <span className="font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                    {t.github.coreStacksLabel(GITHUB_LANGUAGES.length)}
                  </span>
                </div>

                {/* Stacked Bar */}
                <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-neutral-200 dark:bg-neutral-800">
                  {GITHUB_LANGUAGES.map((lang) => {
                    const dimmed = hoveredLang !== null && hoveredLang !== lang.name;
                    return (
                      <div
                        key={lang.name}
                        onMouseEnter={() => setHoveredLang(lang.name)}
                        onMouseLeave={() => setHoveredLang(null)}
                        title={`${lang.name} ${lang.percent}%`}
                        style={{
                          width: `${lang.percent}%`,
                          backgroundColor: lang.color,
                          opacity: dimmed ? 0.35 : 1,
                        }}
                        className="h-full transition-opacity duration-200"
                      />
                    );
                  })}
                </div>

                {/* Language Breakdown Legend */}
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-mono-num">
                  {GITHUB_LANGUAGES.map((lang) => (
                    <button
                      key={lang.name}
                      type="button"
                      onClick={() => setHoveredLang((prev) => (prev === lang.name ? null : lang.name))}
                      onMouseEnter={() => setHoveredLang(lang.name)}
                      onFocus={() => setHoveredLang(lang.name)}
                      onMouseLeave={() => setHoveredLang(null)}
                      onBlur={() => setHoveredLang(null)}
                      className={`inline-flex items-center gap-1.5 transition-opacity cursor-pointer ${
                        hoveredLang !== null && hoveredLang !== lang.name
                          ? 'opacity-45'
                          : 'text-neutral-700 dark:text-neutral-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span>
                        {lang.name} <strong className="font-semibold">{lang.percent}%</strong>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Repository Links */}
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                {PROFILE.featuredRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#131318] text-xs font-mono-num text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors whitespace-nowrap"
                  >
                    <span>{repo.name}</span>
                    <ExternalLink className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
