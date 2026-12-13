import { useState } from 'react';
import {
  BookOpen,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Pill,
  School,
  Smartphone,
  Users,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import type { TranslationContent } from '../data/translations';

interface ProjectArtworkProps {
  project: ProjectItem;
  title: string;
  clearanceLabels?: TranslationContent['projects']['clearanceMockup'];
  className?: string;
}

const DEFAULT_CLEARANCE_LABELS: TranslationContent['projects']['clearanceMockup'] = {
  headerTitle: 'WRU Clearance',
  library: 'Library',
  finance: 'Finance',
  department: 'Dept',
  clearedStatus: 'Cleared',
  pendingStatus: 'Pending',
  platformTag: 'Android Java',
  trackerCaption: 'Student Clearance Tracker',
};

export function ProjectArtwork({
  project,
  title,
  clearanceLabels = DEFAULT_CLEARANCE_LABELS,
  className = 'h-48',
}: ProjectArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-neutral-900 ${className}`}>
        <img
          src={project.image}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none"
        />
      </div>
    );
  }

  if (project.symbolType === 'clearance') {
    return (
      <div
        className={`relative w-full overflow-hidden flex items-center justify-center px-6 py-4 ${className}`}
        style={{
          background: `linear-gradient(135deg, ${project.accentGradient[0]}, ${project.accentGradient[1]})`,
        }}
      >
        <div className="flex items-center gap-5">
          <div className="w-32 rounded-2xl border-2 border-emerald-400/80 bg-[#0d1f16] p-2 shadow-xl transition-transform duration-300 group-hover:-translate-y-0.5">
            <div className="rounded-lg bg-emerald-50 text-emerald-950 p-2 text-[10px] space-y-1.5 font-medium">
              <div className="rounded bg-emerald-400 text-emerald-950 font-bold text-center py-0.5 truncate px-1">
                {clearanceLabels.headerTitle}
              </div>
              <div className="rounded border border-emerald-200 bg-white px-1.5 py-0.5 flex justify-between gap-1">
                <span className="truncate">{clearanceLabels.library}</span>
                <span className="text-emerald-700 font-semibold shrink-0">{clearanceLabels.clearedStatus}</span>
              </div>
              <div className="rounded border border-emerald-200 bg-white px-1.5 py-0.5 flex justify-between gap-1">
                <span className="truncate">{clearanceLabels.finance}</span>
                <span className="text-emerald-700 font-semibold shrink-0">{clearanceLabels.clearedStatus}</span>
              </div>
              <div className="rounded border border-emerald-200 bg-white px-1.5 py-0.5 flex justify-between gap-1">
                <span className="truncate">{clearanceLabels.department}</span>
                <span className="text-amber-700 font-semibold shrink-0">{clearanceLabels.pendingStatus}</span>
              </div>
            </div>
          </div>
          <div className="text-left text-emerald-100 hidden sm:block">
            <Smartphone className="w-7 h-7 text-emerald-300 mb-1.5" aria-hidden="true" />
            <div className="text-xs font-mono-num uppercase tracking-wider text-emerald-300/90">
              {clearanceLabels.platformTag}
            </div>
            <div className="text-sm font-semibold text-white max-w-[155px] leading-snug mt-0.5">
              {clearanceLabels.trackerCaption}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const iconMap = {
    library: BookOpen,
    school: School,
    bank: Landmark,
    hotel: Building2,
    pharmacy: Pill,
    hospital: HeartPulse,
    university: GraduationCap,
    employee: Users,
  } as const;

  const Icon = iconMap[project.symbolType as keyof typeof iconMap] ?? Building2;

  return (
    <div
      className={`relative w-full overflow-hidden flex flex-col items-center justify-center px-6 text-center ${className}`}
      style={{
        background: `linear-gradient(135deg, ${project.accentGradient[0]}, ${project.accentGradient[1]})`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(212,180,63,0.45), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.18), transparent 50%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2.5 transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-[#f3db7e]">
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-semibold text-white/95 tracking-tight line-clamp-2 max-w-[260px]">
          {title}
        </span>
      </div>
    </div>
  );
}
