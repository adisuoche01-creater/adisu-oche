import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Search, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE, PROJECTS, SKILL_CATEGORIES, type ProjectItem } from '../data/portfolioData';
import { LANGUAGE_OPTIONS, type LanguageCode, type TranslationContent } from '../data/translations';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  t: TranslationContent;
  onClose: () => void;
}

export function ProjectModal({ project, t, onClose }: ProjectModalProps) {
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
            className="w-full max-w-xl rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111116] overflow-hidden shadow-2xl"
          >
            <div className="relative">
              <ProjectArtwork
                project={project}
                title={itemT.title}
                clearanceLabels={t.projects.clearanceMockup}
                className="h-56"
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

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-[#f2efe6] mt-2">
                {itemT.title}
              </h3>
              <p className="font-mono-num text-xs text-[#9a7b0a] dark:text-[#d4b43f] mt-1">
                {itemT.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {itemT.description}
              </p>

              <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
                  {project.stack.join(' · ')}
                </div>
                <div className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
                  {itemT.metric}
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-sm font-medium text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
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
  onClose: () => void;
}

export function CertificateModal({ cert, closeLabel, onClose }: CertModalProps) {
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
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="w-9 h-9 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-black/40 border border-neutral-800">
              <img
                src={cert.image}
                alt={cert.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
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
}

export function CliModal({ open, t, onClose }: CliModalProps) {
  const [history, setHistory] = useState<string[]>([t.cli.welcome]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setHistory([t.cli.welcome]);
  }, [t.cli.welcome]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput('');
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'sudo hire') {
      window.location.href = `mailto:${PROFILE.email}?subject=Hiring%20Inquiry`;
      setHistory((prev) => [...prev, `$ ${cmd}`, `mailto:${PROFILE.email}`]);
      return;
    }
    const output = commands[cmd] ?? t.cli.unknownCommand;
    setHistory((prev) => [...prev, `$ ${cmd}`, output]);
  };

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

            <div className="p-5 h-64 overflow-y-auto text-xs sm:text-sm space-y-2 text-emerald-300/90 whitespace-pre-wrap">
              {history.map((line, idx) => (
                <div key={idx} className={line.startsWith('$') ? 'text-[#d4b43f]' : ''}>
                  {line}
                </div>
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
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  t,
  onClose,
  onChangeLanguage,
  onToggleTheme,
  onOpenCli,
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
        id: 'email',
        label: t.commandPalette.sendEmail,
        run: () => {
          onClose();
          window.location.href = `mailto:${PROFILE.email}`;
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
  }, [t, onClose, onChangeLanguage, onToggleTheme, onOpenCli, onSelectProject]);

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
