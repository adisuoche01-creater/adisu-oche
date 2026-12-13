import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  Layers,
  Mail,
  MapPin,
  Phone,
  Printer,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CERTIFICATES, PROFILE, PROJECTS, SKILL_CATEGORIES, type ProjectItem } from '../data/portfolioData';
import { LANGUAGE_OPTIONS, type LanguageCode, type TranslationContent } from '../data/translations';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  t: TranslationContent;
  onClose: () => void;
}

export function ProjectModal({ project, t, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const itemT = project ? t.projects.items[project.id] : null;

  return (
    <AnimatePresence>
      {project && itemT && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label={itemT.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111116] shadow-2xl"
          >
            <div className="relative">
              <ProjectArtwork
                project={project}
                title={itemT.title}
                clearanceLabels={t.projects.clearanceMockup}
                className="h-52 sm:h-56"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeModal}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/65 text-white hover:bg-black/85 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-medium text-[#9a7b0a] dark:text-[#d4b43f]">
                      {t.projects.categoryNames[project.category]}
                    </span>
                    {project.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{t.projects.featuredLabel}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-[#f2efe6] mt-1.5">
                    {itemT.title}
                  </h3>
                  <p className="font-mono-num text-xs text-[#9a7b0a] dark:text-[#d4b43f] mt-1">
                    {itemT.subtitle}
                  </p>
                </div>

                {/* Case study view switcher */}
                <div
                  role="tablist"
                  aria-label={itemT.title}
                  className="inline-flex items-center p-1 rounded-xl bg-neutral-100 dark:bg-[#181820] border border-neutral-200 dark:border-neutral-800 shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'overview'}
                    onClick={() => setActiveTab('overview')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      activeTab === 'overview'
                        ? 'bg-white dark:bg-[#23232d] text-[#9a7b0a] dark:text-[#d4b43f] shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    {t.projects.overviewTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'architecture'}
                    onClick={() => setActiveTab('architecture')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      activeTab === 'architecture'
                        ? 'bg-white dark:bg-[#23232d] text-[#9a7b0a] dark:text-[#d4b43f] shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.projects.architectureTab}</span>
                  </button>
                </div>
              </div>

              {activeTab === 'overview' ? (
                <>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {itemT.description}
                  </p>

                  {/* Highlights */}
                  {itemT.highlights.length > 0 && (
                    <div className="mt-5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#16161d] p-4">
                      <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2.5">
                        {t.projects.highlightsLabel}
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200">
                        {itemT.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-[#9a7b0a] dark:text-[#d4b43f] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-neutral-50 dark:bg-[#17171e] border border-neutral-200/80 dark:border-neutral-800 p-3">
                      <div className="text-neutral-500 dark:text-neutral-400 mb-1">
                        {t.projects.stackLabel}
                      </div>
                      <div className="font-mono-num font-medium text-neutral-900 dark:text-neutral-100">
                        {project.stack.join(' · ')}
                      </div>
                    </div>
                    <div className="rounded-xl bg-neutral-50 dark:bg-[#17171e] border border-neutral-200/80 dark:border-neutral-800 p-3">
                      <div className="text-neutral-500 dark:text-neutral-400 mb-1">
                        {t.projects.impactLabel}
                      </div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {itemT.metric}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#16161d] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-3">
                      <Database className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                      <span>{t.projects.entitiesLabel}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {itemT.entities.map((entity, idx) => (
                        <div
                          key={entity}
                          className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111116] px-3 py-2 flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="font-mono-num font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                            {entity}
                          </span>
                          <span className="font-mono-num text-[11px] text-[#9a7b0a] dark:text-[#d4b43f]">
                            0{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-[#17171e] p-4">
                    <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-3">
                      {t.projects.dataFlowLabel}
                    </div>
                    <ol className="space-y-2.5">
                      {itemT.flow.map((step, idx) => (
                        <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200">
                          <span className="w-5 h-5 rounded-md bg-[#d4b43f]/20 text-[#9a7b0a] dark:text-[#d4b43f] font-mono-num text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(itemT.title)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.projects.inquireBtn}</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-100 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] transition-colors"
                  >
                    <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.projects.githubBtn}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
                >
                  {t.projects.closeModal}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CertModalProps {
  cert: { title: string; issuer: string; year: string; image: string } | null;
  closeLabel: string;
  openOriginalLabel: string;
  onClose: () => void;
}

export function CertificateModal({ cert, closeLabel, openOriginalLabel, onClose }: CertModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [cert?.image]);

  useEffect(() => {
    if (!cert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-3xl rounded-2xl border border-neutral-800 bg-[#111116] p-4 sm:p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-mono-num text-[#d4b43f]">
                  {cert.issuer} · {cert.year}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                  {cert.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-700 text-xs font-medium text-neutral-200 hover:border-[#d4b43f] hover:text-[#d4b43f] transition-colors"
                >
                  <span>{openOriginalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={closeLabel}
                  className="w-9 h-9 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden bg-black/40 border border-neutral-800">
              {!imgError ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full max-h-[70vh] object-contain mx-auto"
                />
              ) : (
                <div className="py-16 px-6 text-center space-y-2">
                  <div className="font-mono-num text-xs text-[#d4b43f]">
                    {cert.issuer} · {cert.year}
                  </div>
                  <div className="font-display text-2xl font-semibold text-white">
                    {cert.title}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ResumeModalProps {
  open: boolean;
  t: TranslationContent;
  onClose: () => void;
}

export function ResumeModal({ open, t, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.cvModal.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[72] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.18 }}
            className="print-cv-sheet w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0f0f14] text-neutral-900 dark:text-[#f2efe6] shadow-2xl"
          >
            {/* Top Sticky Action Bar */}
            <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#0f0f14]/95 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{t.cvModal.badge}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.cvModal.printBtn}</span>
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>{t.cvModal.downloadPdf}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.cvModal.closeBtn}
                  className="w-8 h-8 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Structured CV Sheet Body */}
            <div className="p-6 sm:p-8 space-y-7">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-neutral-200 dark:border-neutral-800">
                <img
                  src={PROFILE.portraitSrc}
                  alt={t.hero.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-cover object-top ring-2 ring-[#9a7b0a]/50 dark:ring-[#d4b43f]/60 shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-white">
                    {t.cvModal.title}
                  </h2>
                  <p className="text-sm text-[#9a7b0a] dark:text-[#d4b43f] font-medium mt-1">
                    {t.cvModal.subtitle}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                      {PROFILE.email}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-num">
                      <Phone className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                      {PROFILE.phoneDisplay}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                      {t.hero.locationText}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono-num uppercase tracking-wider text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
                  {t.cvModal.summaryHeading}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {t.hero.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-mono-num uppercase tracking-wider text-[#9a7b0a] dark:text-[#d4b43f] mb-3">
                    {t.cvModal.educationHeading}
                  </h3>
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#14141b] p-4">
                    <div className="font-semibold text-sm text-neutral-950 dark:text-white">
                      {t.education.degreeTitle}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {t.education.universityLocation}
                    </div>
                    <div className="mt-2 font-mono-num text-xs font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                      {t.education.cgpaLabel}: {PROFILE.cgpa}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono-num uppercase tracking-wider text-[#9a7b0a] dark:text-[#d4b43f] mb-3">
                    {t.cvModal.languagesHeading}
                  </h3>
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#14141b] p-4 space-y-2 text-xs sm:text-sm">
                    <div className="font-semibold text-neutral-950 dark:text-white">
                      {t.about.facts.spokenValue}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {t.about.facts.availabilityValue}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono-num uppercase tracking-wider text-[#9a7b0a] dark:text-[#d4b43f] mb-3">
                  {t.cvModal.experienceHeading}
                </h3>
                <div className="space-y-3">
                  {t.cvModal.experienceItems.map((exp) => (
                    <div
                      key={exp.role}
                      className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-[#14141b] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold text-sm text-neutral-950 dark:text-white">
                          {exp.role}
                        </span>
                        <span className="font-mono-num text-xs text-[#9a7b0a] dark:text-[#d4b43f]">
                          {exp.period}
                        </span>
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {exp.org}
                      </div>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-mono-num uppercase tracking-wider text-[#9a7b0a] dark:text-[#d4b43f] mb-2.5">
                    {t.cvModal.skillsHeading}
                  </h3>
                  <div className="text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 font-mono-num">
                    {SKILL_CATEGORIES.flatMap((c) => c.items.map((i) => i.name)).join(' · ')}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono-num uppercase tracking-wider text-[#9a7b0a] dark:text-[#d4b43f] mb-2.5">
                    {t.cvModal.certsHeading}
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                    {CERTIFICATES.map((c) => (
                      <li key={c.id} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#9a7b0a] dark:text-[#d4b43f]">
                          ·
                        </span>
                        <span>
                          {t.certs.items[c.id]?.title} ({c.year})
                        </span>
                      </li>
                    ))}
                    {t.certs.tracks.map((track) => (
                      <li key={track.title} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#9a7b0a] dark:text-[#d4b43f]">
                          ·
                        </span>
                        <span>
                          {track.title} — {track.provider} ({track.year})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CliModalProps {
  open: boolean;
  t: TranslationContent;
  onClose: () => void;
  onOpenCv: () => void;
  onDownloadVcard: () => void;
}

export function CliModal({ open, t, onClose, onOpenCv, onDownloadVcard }: CliModalProps) {
  const [history, setHistory] = useState<string[]>([t.cli.welcome]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory([t.cli.welcome]);
  }, [t.cli.welcome]);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const commands: Record<string, string> = {
    help: t.cli.helpText,
    about: t.cli.aboutText,
    skills: SKILL_CATEGORIES.flatMap((c) => c.items.map((i) => i.name)).join(', '),
    projects: PROJECTS.map((p) => t.projects.items[p.id]?.title ?? p.id).join('\n'),
    contact: `${PROFILE.email} · ${PROFILE.phoneDisplay} · ${PROFILE.location}`,
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'cv') {
      onClose();
      onOpenCv();
      return;
    }
    if (cmd === 'vcard') {
      onDownloadVcard();
      setHistory((prev) => [...prev, `$ ${cmd}`, t.toast.savedVcard]);
      return;
    }
    if (cmd === 'sudo hire') {
      const link = document.createElement('a');
      link.href = `mailto:${PROFILE.email}?subject=Hiring%20Inquiry`;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setHistory((prev) => [...prev, `$ ${cmd}`, `mailto:${PROFILE.email}`]);
      return;
    }
    const output = commands[cmd] ?? t.cli.unknownCommand;
    setHistory((prev) => [...prev, `$ ${cmd}`, output]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input;
    setInput('');
    runCommand(cmd);
  };

  const quickCommands = ['help', 'about', 'projects', 'skills', 'contact', 'cv', 'vcard', 'clear'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cli-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.cliLabel}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-2xl rounded-2xl border border-neutral-800 bg-[#0b0b0f] text-neutral-100 overflow-hidden shadow-2xl font-mono-num"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-[#121218]">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <Terminal className="w-4 h-4 text-[#d4b43f]" aria-hidden="true" />
                <span>{t.cli.title}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeModal}
                className="w-8 h-8 rounded-lg hover:bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div ref={historyRef} className="p-5 h-64 overflow-y-auto text-xs sm:text-sm space-y-2 text-emerald-300/90 whitespace-pre-wrap">
              {history.map((line, idx) => (
                <div key={idx} className={line.startsWith('$') ? 'text-[#d4b43f]' : ''}>
                  {line}
                </div>
              ))}
            </div>

            <div className="px-4 py-2 border-t border-neutral-800/80 bg-[#0e0e13] flex flex-wrap items-center gap-1.5">
              {quickCommands.map((qc) => (
                <button
                  key={qc}
                  type="button"
                  onClick={() => runCommand(qc)}
                  className="px-2.5 py-1 rounded-md border border-neutral-800 bg-[#15151c] text-[11px] text-neutral-300 hover:border-[#d4b43f]/60 hover:text-[#d4b43f] transition-colors cursor-pointer"
                >
                  {qc}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="border-t border-neutral-800 p-3 bg-[#101015] flex gap-2">
              <span className="text-[#d4b43f] text-sm self-center">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.cli.inputPlaceholder}
                className="flex-1 bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CommandPaletteProps {
  open: boolean;
  t: TranslationContent;
  onClose: () => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onToggleTheme: () => void;
  onOpenCli: () => void;
  onOpenCv: () => void;
  onCopyEmail: () => void;
  onCopyLink: () => void;
  onDownloadVcard: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  t,
  onClose,
  onChangeLanguage,
  onToggleTheme,
  onOpenCli,
  onOpenCv,
  onCopyEmail,
  onCopyLink,
  onDownloadVcard,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo(() => {
    const jump = (id: string) => () => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'about', label: `${t.commandPalette.goTo}: ${t.nav.about}`, run: jump('about') },
      { id: 'projects', label: `${t.commandPalette.goTo}: ${t.nav.projects}`, run: jump('projects') },
      { id: 'skills', label: `${t.commandPalette.goTo}: ${t.nav.skills}`, run: jump('skills') },
      { id: 'education', label: `${t.commandPalette.goTo}: ${t.nav.education}`, run: jump('education') },
      { id: 'certs', label: `${t.commandPalette.goTo}: ${t.nav.certifications}`, run: jump('certs') },
      { id: 'workflow', label: `${t.commandPalette.goTo}: ${t.commandPalette.workflowNav}`, run: jump('workflow') },
      { id: 'faq', label: `${t.commandPalette.goTo}: ${t.commandPalette.faqNav}`, run: jump('faq') },
      { id: 'contact', label: `${t.commandPalette.goTo}: ${t.nav.contact}`, run: jump('contact') },
      ...LANGUAGE_OPTIONS.map((opt) => ({
        id: `lang-${opt.code}`,
        label: `${t.nav.languageMenuTitle}: ${opt.nativeName} (${opt.englishName})`,
        run: () => {
          onChangeLanguage(opt.code);
          onClose();
        },
      })),
      {
        id: 'cv',
        label: t.commandPalette.openCv,
        run: () => {
          onClose();
          onOpenCv();
        },
      },
      {
        id: 'theme',
        label: t.commandPalette.toggleTheme,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'cli',
        label: t.commandPalette.openCli,
        run: () => {
          onClose();
          onOpenCli();
        },
      },
      {
        id: 'copy-email',
        label: t.commandPalette.copyEmail,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'copy-link',
        label: t.commandPalette.copyLink,
        run: () => {
          onCopyLink();
          onClose();
        },
      },
      {
        id: 'vcard',
        label: t.commandPalette.downloadVcard,
        run: () => {
          onDownloadVcard();
          onClose();
        },
      },
      {
        id: 'email',
        label: t.commandPalette.sendEmail,
        run: () => {
          onClose();
          const link = document.createElement('a');
          link.href = `mailto:${PROFILE.email}`;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        label: `${t.commandPalette.projectPrefix}: ${t.projects.items[project.id]?.title ?? project.id}`,
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
    ];
  }, [
    t,
    onClose,
    onChangeLanguage,
    onToggleTheme,
    onOpenCli,
    onOpenCv,
    onCopyEmail,
    onCopyLink,
    onDownloadVcard,
    onSelectProject,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((action) => action.label.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.searchShortcut}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            className="w-full max-w-lg rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111116] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
              <Search className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose();
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIndex((prev) => Math.min(prev + 1, Math.max(0, filtered.length - 1)));
                  }
                  if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIndex((prev) => Math.max(prev - 1, 0));
                  }
                  if (e.key === 'Enter' && filtered[selectedIndex]) {
                    e.preventDefault();
                    filtered[selectedIndex].run();
                  }
                }}
                placeholder={t.commandPalette.placeholder}
                className="flex-1 bg-transparent text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeModal}
                className="p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center text-sm text-neutral-500">
                  {t.commandPalette.noResults}
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm cursor-pointer transition-colors ${
                      idx === selectedIndex
                        ? 'bg-[#d4b43f]/15 text-[#9a7b0a] dark:text-[#d4b43f] font-medium'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="font-mono-num">ESC</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
