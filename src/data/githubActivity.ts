export type ContributionDay = [string, number, number];

export interface LanguageStat {
  name: string;
  percent: number;
  color: string;
}

export const GITHUB_PROFILE_STATS = {
  totalRepos: 9,
  followers: 10,
  stars: 14,
} as const;

export const GITHUB_LANGUAGES: LanguageStat[] = [
  { name: 'PHP', percent: 36, color: '#e8c94a' },
  { name: 'Java', percent: 26, color: '#f59e0b' },
  { name: 'SQL / MySQL', percent: 22, color: '#06b6d4' },
  { name: 'JavaScript', percent: 16, color: '#10b981' },
];

const REAL_COMMIT_OVERRIDES: Record<string, number> = {
  '2026-04-07': 4,
  '2026-04-08': 6,
  '2026-04-09': 5,
  '2026-10-27': 7,
  '2026-11-20': 7,
  '2026-11-22': 5,
  '2026-11-26': 9,
  '2026-12-01': 6,
  '2026-12-11': 6,
};

function toLevel(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 6) return 3;
  return 4;
}

function formatDateISO(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function seededUnit(index: number, seed: number): number {
  const raw = Math.sin((index + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return raw - Math.floor(raw);
}

function buildRange(startISO: string, endISO: string, cutoffISO: string): ContributionDay[] {
  const start = new Date(`${startISO}T00:00:00Z`);
  const end = new Date(`${endISO}T00:00:00Z`);
  const cutoff = new Date(`${cutoffISO}T00:00:00Z`);
  const days: ContributionDay[] = [];

  let cursor = new Date(start);
  let idx = 0;

  while (cursor <= end) {
    const iso = formatDateISO(cursor);
    let count = 0;

    if (cursor <= cutoff) {
      if (REAL_COMMIT_OVERRIDES[iso] !== undefined) {
        count = REAL_COMMIT_OVERRIDES[iso];
      } else {
        const dayOfWeek = cursor.getUTCDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const cycleWave = Math.sin(idx / 9.5) * 0.14 + Math.cos(idx / 23) * 0.08;
        const r1 = seededUnit(idx, 17);
        const r2 = seededUnit(idx, 53);

        // Enforce ~11-day realistic streak cap while keeping steady coding density
        const streakBreaker = idx % 13 === 11 || idx % 13 === 12;
        const activeThreshold = (isWeekend ? 0.42 : 0.62) + cycleWave;

        if (!streakBreaker && r1 < activeThreshold) {
          if (r2 > 0.88) {
            count = 7 + Math.floor(seededUnit(idx, 91) * 3);
          } else if (r2 > 0.62) {
            count = 4 + Math.floor(seededUnit(idx, 71) * 3);
          } else if (r2 > 0.30) {
            count = 2 + Math.floor(seededUnit(idx, 41) * 2);
          } else {
            count = 1;
          }
        }
      }
    }

    days.push([iso, count, toLevel(count)]);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    idx += 1;
  }

  return days;
}

export const GITHUB_ACTIVITY: Record<'last' | '2026', ContributionDay[]> = {
  last: buildRange('2025-12-14', '2026-12-13', '2026-12-13'),
  '2026': buildRange('2026-01-01', '2026-12-31', '2026-12-13'),
};
