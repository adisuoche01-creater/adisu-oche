import { useMemo, useState } from 'react';
import { BookOpen, Calendar, ExternalLink, Flame, GitBranch, Search, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { GITHUB_ACTIVITY, type ContributionDay } from '../data/githubActivity';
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
    days.forEach(([dateStr], index) => {
      const date = new Date(`${dateStr}T00:00:00`);
      const month = date.getMonth();
      const weekIndex = Math.floor((index + firstDayOffset) / 7);
      if (month !== lastMonth && date.getDate() <= 7) {
        monthMarkers.push({
          label: t.github.monthsShort[month] ?? '',
          weekIndex,
        });
        lastMonth = month;
      }
    });

    return { days, firstDayOffset, total, activeDays, longestStreak, monthMarkers };
  }, [ghPeriod, t.github.monthsShort]);

  const periodText = ghPeriod === 'last' ? t.github.periodLast : t.github.period2026;

  const getCellColorClass = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-[#d4b43f]/30 dark:bg-[#d4b43f]/30';
      case 2:
        return 'bg-[#d4b43f]/55 dark:bg-[#d4b43f]/55';
      case 3:
        return 'bg-[#c59f1f]/80 dark:bg-[#d4b43f]/80';
      case 4:
        return 'bg-[#9a7b0a] dark:bg-[#e8c94a]';
      default:
        return 'bg-neutral-200/80 dark:bg-neutral-800/80';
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
                return <circle key={c.key} cx={cx} cy={cy} r={4} fill="#d4b43f" />;
              })}
              {categoryAverages.map((c, i) => {
                const [tx, ty] = radarPoints.pt(i, 130);
                return (
                  <text
                    key={c.key}
                    x={tx}
                    y={ty}
                    fontSize={11}
                    fill="currentColor"
                    textAnchor="middle"
                    className="font-mono-num"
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
              {categoryAverages.map((cat) => (
                <div
                  key={cat.key}
                  className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/70 dark:bg-[#131318] px-4 py-3"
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
                </div>
              ))}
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
              type="search"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder={t.skills.searchPlaceholder}
              aria-label={t.skills.searchPlaceholder}
              className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111115] text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
            />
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
            {t.skills.emptyState}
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
        <div className="mt-14 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-neutral-200/80 dark:border-neutral-800/80">
            <div>
              <span className="block font-mono-num text-xs text-[#9a7b0a] dark:text-[#d4b43f] mb-1">
                {t.github.kicker}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-[#f2efe6]">
                {t.github.headingLead}{' '}
                <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.github.headingAccent}</em>
              </h3>
              <p className="text-xs sm:text-sm font-mono-num text-neutral-500 dark:text-neutral-400 mt-1">
                {t.github.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex items-center p-1 rounded-lg bg-neutral-100 dark:bg-[#14141a] border border-neutral-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => setGhPeriod('last')}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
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
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#1e1e26] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.github.periodLast}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGhPeriod('2026')}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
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
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#1e1e26] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.github.period2026}</span>
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] whitespace-nowrap shrink-0 transition-colors"
              >
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.github.viewGithub}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4 GitHub KPIs */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/60 dark:bg-[#131318] p-4">
              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>{t.github.stats.reposLabel}</span>
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="font-mono-num text-2xl font-bold text-neutral-950 dark:text-white mt-1.5">
                9
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {t.github.stats.reposSub}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/60 dark:bg-[#131318] p-4">
              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>{t.github.stats.activeDaysLabel}</span>
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="font-mono-num text-2xl font-bold text-neutral-950 dark:text-white mt-1.5">
                {ghStats.activeDays}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {t.github.stats.activeDaysSub}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/60 dark:bg-[#131318] p-4">
              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>{t.github.stats.contributionsLabel}</span>
                <TrendingUp className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
              </div>
              <div className="font-mono-num text-2xl font-bold text-[#9a7b0a] dark:text-[#d4b43f] mt-1.5">
                {ghStats.total}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {periodText}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/60 dark:bg-[#131318] p-4">
              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>{t.github.stats.streakLabel}</span>
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="font-mono-num text-2xl font-bold text-neutral-950 dark:text-white mt-1.5">
                {ghStats.longestStreak}{' '}
                <span className="text-sm font-normal text-neutral-500 dark:text-neutral-400">
                  {t.github.stats.streakUnit}
                </span>
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {t.github.stats.streakSub}
              </div>
            </div>
          </div>

          {/* Heatmap */}
          <div className="mt-6 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs sm:text-sm">
              <div className="font-medium text-neutral-900 dark:text-neutral-100">
                {t.github.contributionsSummary(ghStats.total, periodText)}
                <span className="block sm:inline sm:ml-2 font-normal text-neutral-500 dark:text-neutral-400 text-xs">
                  {hoveredDay
                    ? `· ${hoveredDay[0]} — ${hoveredDay[1]}`
                    : `· ${t.github.hoverHint}`}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                <span>{t.github.lessLabel}</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span key={lvl} className={`w-3 h-3 rounded-[3px] ${getCellColorClass(lvl)}`} />
                ))}
                <span>{t.github.moreLabel}</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-flex gap-2 min-w-max">
                {/* Day labels */}
                <div className="grid grid-rows-7 gap-[3px] pt-5 text-[10px] font-mono-num text-neutral-400 pr-1">
                  <span />
                  <span className="leading-[11px]">{t.github.daysShort[0]}</span>
                  <span />
                  <span className="leading-[11px]">{t.github.daysShort[1]}</span>
                  <span />
                  <span className="leading-[11px]">{t.github.daysShort[2]}</span>
                  <span />
                </div>

                <div>
                  {/* Month row */}
                  <div className="relative h-5 text-[10px] font-mono-num text-neutral-400">
                    {ghStats.monthMarkers.map((marker, idx) => (
                      <span
                        key={`${marker.label}-${idx}`}
                        className="absolute top-0"
                        style={{ left: `${marker.weekIndex * 14}px` }}
                      >
                        {marker.label}
                      </span>
                    ))}
                  </div>

                  {/* Cells */}
                  <div className="grid grid-rows-7 grid-flow-col gap-[3px]">
                    {Array.from({ length: ghStats.firstDayOffset }).map((_, emptyIdx) => (
                      <span key={`empty-${emptyIdx}`} className="w-[11px] h-[11px]" />
                    ))}
                    {ghStats.days.map((day) => {
                      const [dateStr, count, level] = day;
                      return (
                        <button
                          key={dateStr}
                          type="button"
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          title={`${count} contributions on ${dateStr}`}
                          aria-label={`${dateStr}: ${count}`}
                          className={`w-[11px] h-[11px] rounded-[2px] transition-transform hover:scale-125 focus:outline-none ${getCellColorClass(level)}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Repo links */}
            <div className="mt-4 pt-4 border-t border-neutral-200/70 dark:border-neutral-800/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-num">
              {PROFILE.featuredRepos.map((repo, index) => (
                <span key={repo.name} className="inline-flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                      ·
                    </span>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-neutral-600 dark:text-neutral-400 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors"
                  >
                    <span>{repo.name}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
