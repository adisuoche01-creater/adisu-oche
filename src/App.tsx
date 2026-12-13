import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Network,
  Phone,
  Search,
  Send,
  Smartphone,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './components/Header';
import { HeroCanvas } from './components/HeroCanvas';
import {
  CertificateModal,
  CliModal,
  CommandPalette,
  ProjectModal,
  ResumeModal,
} from './components/Modals';
import { ProjectArtwork } from './components/ProjectArtwork';
import { SkillsAndActivity } from './components/SkillsAndActivity';
import {
  CERTIFICATES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { TRANSLATIONS, type LanguageCode } from './data/translations';

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'education', 'certs', 'contact'];

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('portfolio_lang');
      if (saved === 'en' || saved === 'am' || saved === 'om') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Hero typewriter
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Projects state
  const [projectFilter, setProjectFilter] = useState<'All' | ProjectCategory>('All');
  const [projectQuery, setProjectQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Modals state
  const [selectedCert, setSelectedCert] = useState<{
    title: string;
    issuer: string;
    year: string;
    image: string;
  } | null>(null);
  const [cliOpen, setCliOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);
  const [ethiopiaTime, setEthiopiaTime] = useState('');

  // Image error fallbacks
  const [portraitError, setPortraitError] = useState(false);
  const [qrError, setQrError] = useState(false);

  // Contact copy & form state
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'link' | null>(null);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const t = TRANSLATIONS[language];

  // Live Ethiopia time (EAT / UTC+3)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Addis_Ababa',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setEthiopiaTime(formatted);
      } catch {
        setEthiopiaTime('');
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  // Sync HTML lang attribute & storage
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('portfolio_lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  // Sync HTML dark class & storage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Reset typewriter safely when language changes
  useEffect(() => {
    setRoleIndex(0);
    setCharCount(0);
    setIsDeleting(false);
  }, [language]);

  // Role typewriter effect
  useEffect(() => {
    const roles = t.hero.roles;
    const currentRole = roles[roleIndex % roles.length] ?? '';
    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charCount === currentRole.length) {
      delay = 1500;
    } else if (isDeleting && charCount === 0) {
      delay = 220;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [t.hero.roles, roleIndex, charCount, isDeleting]);

  // Scroll progress & scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const docEl = document.documentElement;
      const scrollable = docEl.scrollHeight - docEl.clientHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      setScrollProgress(progress);
      setShowScrollTop(window.scrollY > 650);

      let current = 'about';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= docEl.scrollHeight - 40) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scroll while any modal or command palette is open
  useEffect(() => {
    const hasOpenModal = Boolean(selectedProject || selectedCert || cliOpen || cvOpen || paletteOpen);
    document.body.style.overflow = hasOpenModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, selectedCert, cliOpen, cvOpen, paletteOpen]);

  // Global keyboard shortcuts (Ctrl+K or /)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName ?? '';
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const marqueeItems = useMemo(
    () => SKILL_CATEGORIES.flatMap((category) => category.items.map((item) => item.name)),
    []
  );

  const projectCategories = useMemo(
    () => [
      { key: 'All' as const, label: t.projects.allTab, count: PROJECTS.length },
      {
        key: 'Android' as const,
        label: t.projects.categoryNames.Android,
        count: PROJECTS.filter((p) => p.category === 'Android').length,
      },
      {
        key: 'Web App' as const,
        label: t.projects.categoryNames['Web App'],
        count: PROJECTS.filter((p) => p.category === 'Web App').length,
      },
      {
        key: 'Database' as const,
        label: t.projects.categoryNames.Database,
        count: PROJECTS.filter((p) => p.category === 'Database').length,
      },
    ],
    [t.projects]
  );

  const filteredProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = projectFilter === 'All' || project.category === projectFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const localized = t.projects.items[project.id];
      const searchable = [
        localized?.title ?? '',
        localized?.subtitle ?? '',
        localized?.description ?? '',
        localized?.metric ?? '',
        project.category,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [projectFilter, projectQuery, t.projects.items]);

  const handleCopy = async (key: 'email' | 'phone' | 'link', value: string) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedKey(key);
      const msg =
        key === 'email'
          ? t.toast.copiedEmail
          : key === 'phone'
          ? t.toast.copiedPhone
          : t.toast.copiedLink;
      setToastText(msg);
      window.setTimeout(() => setCopiedKey(null), 1600);
      window.setTimeout(() => setToastText(null), 2200);
    }
  };

  const handleDownloadVcard = () => {
    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:Zemedkun;${PROFILE.shortName};;;`,
      `FN:${PROFILE.fullName}`,
      'ORG:Werabe University (IT Student)',
      'TITLE:Full-Stack & Android Developer · Aspiring System Administrator',
      `TEL;TYPE=CELL,VOICE:${PROFILE.phoneRaw}`,
      `EMAIL;TYPE=PREF,INTERNET:${PROFILE.email}`,
      `ADR;TYPE=HOME:;;Wolaita Sodo;;SNNPR;;Ethiopia`,
      `URL:${PROFILE.githubUrl}`,
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcardLines], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Adisu_Oche.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setToastText(t.toast.savedVcard);
    window.setTimeout(() => setToastText(null), 2400);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !formName.trim() ||
      !emailPattern.test(formEmail.trim()) ||
      formMessage.trim().length < 10
    ) {
      setFormError(true);
      setFormSent(false);
      return;
    }
    setFormError(false);
    setFormSent(true);
    const subject = formSubject.trim() || 'Portfolio Contact';
    const body = `${formMessage.trim()}\n\n— ${formName.trim()} (${formEmail.trim()})`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => setFormSent(false), 6000);
  };

  const serviceIcons = [Globe, Database, Smartphone, Network];
  const workflowIcons = [Compass, Layers, Code2, CheckCircle2];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#faf8f2] dark:bg-[#060608] text-neutral-900 dark:text-[#f2efe6] transition-colors duration-200">
        <Header
          t={t}
          language={language}
          onChangeLanguage={setLanguage}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          activeSection={activeSection}
          scrollProgress={scrollProgress}
        />

        {/* Hero Section */}
        <main>
          <section id="home" className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
            <div aria-hidden="true" className="hero-ambient-glow absolute inset-0 pointer-events-none" />
            <div aria-hidden="true" className="bg-studio-grid absolute inset-0 pointer-events-none" />
            <HeroCanvas theme={theme} />
            <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
            {/* Utility strip inside hero (Theme, CLI, Quick Search) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-neutral-200/70 dark:border-neutral-800/70">
              <div className="text-xs sm:text-sm font-medium text-[#9a7b0a] dark:text-[#d4b43f]">
                {t.hero.universityKicker}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#101014] text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 whitespace-nowrap cursor-pointer transition-colors"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-3.5 h-3.5 text-[#d4b43f]" aria-hidden="true" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-[#9a7b0a]" aria-hidden="true" />
                  )}
                  <span>{theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCliOpen(true)}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#101014] text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                  <span>{t.nav.cliLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#101014] text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.nav.searchShortcut}</span>
                </button>
              </div>
            </div>

            {/* Split Hero Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-stretch">
              <div className="flex flex-col justify-center">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.12] tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
                  {t.hero.greetingPrefix}
                  <br />
                  <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.hero.nameHighlight}</em>
                </h1>

                <div className="mt-4 h-7 flex items-center gap-2 font-mono-num text-sm sm:text-base text-[#9a7b0a] dark:text-[#d4b43f]">
                  <span aria-hidden="true" className="opacity-60">
                    &lt;/&gt;
                  </span>
                  <span>{(t.hero.roles[roleIndex % t.hero.roles.length] ?? '').slice(0, charCount)}</span>
                  <span aria-hidden="true" className="inline-block w-2 h-4 bg-[#9a7b0a] dark:bg-[#d4b43f] opacity-80" />
                </div>

                <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
                  {t.hero.summary}
                </p>

                {/* Clean unboxed contact metadata */}
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                    <span>{t.hero.locationText}</span>
                  </span>
                  <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                    ·
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                    ·
                  </span>
                  <a
                    href={`tel:${PROFILE.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-mono-num hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                    <span>{PROFILE.phoneDisplay}</span>
                  </a>
                </div>

                {/* Primary Hero CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <span>{t.hero.selectedWorksBtn}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111115] text-sm font-semibold text-neutral-900 dark:text-[#f2efe6] hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                    <span>{t.hero.interactiveCvBtn}</span>
                  </button>

                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.resumePdfBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>{t.hero.contactBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Column: Circular Profile Card with Calibrated Orbital Halo */}
              <div className="group relative rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#0e0e12]/95 p-6 sm:p-8 flex flex-col items-center justify-center text-center overflow-hidden shadow-sm hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50 transition-colors">
                <div
                  aria-hidden="true"
                  className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#d4b43f]/15 dark:bg-[#d4b43f]/12 blur-3xl pointer-events-none"
                />

                <div className="relative flex items-center justify-center">
                  {/* Outer calibrated rotating studio compass halo */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 260"
                    className="animate-orbit-slow absolute w-[228px] h-[228px] sm:w-[264px] sm:h-[264px] text-[#9a7b0a]/35 dark:text-[#d4b43f]/35 pointer-events-none"
                  >
                    <circle
                      cx="130"
                      cy="130"
                      r="125"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 8"
                    />
                    <circle cx="130" cy="5" r="2.5" fill="currentColor" />
                    <circle cx="130" cy="255" r="2.5" fill="currentColor" />
                  </svg>

                  {/* Inner subtle counter-rotating orbital hairline */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 240"
                    className="animate-orbit-reverse absolute w-[208px] h-[208px] sm:w-[242px] sm:h-[242px] text-[#9a7b0a]/25 dark:text-[#d4b43f]/25 pointer-events-none"
                  >
                    <circle
                      cx="120"
                      cy="120"
                      r="116"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="56 125"
                    />
                  </svg>

                  <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1.5 bg-gradient-to-br from-[#d4b43f] via-[#9a7b0a]/60 to-neutral-300 dark:to-neutral-700 shadow-xl transition-transform duration-300 group-hover:scale-[1.02]">
                    <div className="w-full h-full rounded-full overflow-hidden bg-neutral-100 dark:bg-[#15151b] ring-4 ring-white dark:ring-[#0e0e12]">
                      {!portraitError ? (
                        <img
                          src={PROFILE.portraitSrc}
                          alt={t.hero.portraitAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-5xl font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                          {PROFILE.initials}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-5">
                  <h2 className="font-display text-2xl font-semibold text-neutral-950 dark:text-[#f2efe6] leading-tight">
                    {PROFILE.shortName}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                    {t.hero.portraitRole}
                  </p>
                  <div className="mt-2 font-mono-num text-xs font-medium text-[#9a7b0a] dark:text-[#d4b43f]">
                    {t.hero.portraitStatus}
                  </div>
                  {ethiopiaTime && (
                    <div className="mt-1.5 inline-flex items-center gap-1.5 font-mono-num text-xs text-neutral-500 dark:text-neutral-400">
                      <Clock className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                      <span>
                        {t.hero.localTimeLabel} · {ethiopiaTime}
                      </span>
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-5 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 w-full flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#14141a] text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <GitBranch className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                    title="Telegram"
                    className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#14141a] text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`https://wa.me/${PROFILE.phoneRaw.replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#14141a] text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email"
                    title={PROFILE.email}
                    className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#14141a] text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadVcard}
                    aria-label={t.contact.saveVcardBtn}
                    title={t.contact.saveVcardBtn}
                    className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#14141a] text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] hover:-translate-y-0.5 flex items-center justify-center transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Row Below Hero Split */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white/95 dark:bg-[#0d0d11]/95 p-5 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 hover:-translate-y-0.5 transition-all duration-200">
                <div className="min-w-0">
                  <div className="font-display text-2xl sm:text-[28px] font-bold text-[#9a7b0a] dark:text-[#d4b43f] tabular-nums leading-tight">
                    {t.hero.stats.academicValue}
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                    {t.hero.stats.cgpaLabel}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                    {t.hero.stats.cgpaSub}
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white/95 dark:bg-[#0d0d11]/95 p-5 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 hover:-translate-y-0.5 transition-all duration-200">
                <div className="min-w-0">
                  <div className="font-display text-2xl sm:text-[28px] font-bold text-neutral-950 dark:text-white tabular-nums leading-tight">
                    {PROJECTS.length}
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                    {t.hero.stats.projectsLabel}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                    {t.hero.stats.projectsSub}
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
                >
                  <Layers className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white/95 dark:bg-[#0d0d11]/95 p-5 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 hover:-translate-y-0.5 transition-all duration-200">
                <div className="min-w-0">
                  <div className="font-display text-2xl sm:text-[28px] font-bold text-neutral-950 dark:text-white tabular-nums leading-tight">
                    5
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                    {t.hero.stats.certsLabel}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                    {t.hero.stats.certsSub}
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
                >
                  <Award className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800/90 bg-white/95 dark:bg-[#0d0d11]/95 p-5 flex items-center justify-between gap-4 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/40 hover:-translate-y-0.5 transition-all duration-200">
                <div className="min-w-0">
                  <div className="font-display text-2xl sm:text-[28px] font-bold text-neutral-950 dark:text-white tabular-nums leading-tight">
                    100+
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                    {t.hero.stats.downloadsLabel}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                    {t.hero.stats.downloadsSub}
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl border border-[#9a7b0a]/25 dark:border-[#d4b43f]/25 bg-[#9a7b0a]/10 dark:bg-[#d4b43f]/10 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f] shrink-0"
                >
                  <Smartphone className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Marquee Divider */}
        <div className="border-y border-neutral-200/80 dark:border-neutral-800/80 bg-white/60 dark:bg-[#0b0b0f] py-3.5 overflow-hidden select-none">
          <div className="animate-marquee text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
            {[...marqueeItems, ...marqueeItems].map((skillName, idx) => (
              <span key={`${skillName}-${idx}`} className="inline-flex items-center">
                <span className="px-4">{skillName}</span>
                <span aria-hidden="true" className="text-[#9a7b0a] dark:text-[#d4b43f]">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* About Section */}
        <section id="about" className="scroll-mt-20 py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.about.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.about.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.about.headingAccent}</em>
            </h2>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 sm:p-8 space-y-4 text-base leading-relaxed">
                <p className="text-neutral-900 dark:text-neutral-100">{t.about.p1}</p>
                <p className="text-neutral-600 dark:text-neutral-400">{t.about.p2}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.about.facts.fieldLabel}
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-neutral-950 dark:text-white">
                    {t.about.facts.fieldValue}
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.about.facts.levelLabel}
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-neutral-950 dark:text-white">
                    {t.about.facts.levelValue}
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.about.facts.universityLabel}
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-neutral-950 dark:text-white">
                    {t.about.facts.universityValue}
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.about.facts.goalLabel}
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                    {t.about.facts.goalValue}
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.about.facts.spokenLabel}
                  </div>
                  <div className="mt-1.5 text-sm sm:text-base font-semibold text-neutral-950 dark:text-white">
                    {t.about.facts.spokenValue}
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.about.facts.availabilityLabel}
                  </div>
                  <div className="mt-1.5 text-sm sm:text-base font-semibold text-neutral-950 dark:text-white">
                    {t.about.facts.availabilityValue}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.about.services.map((service, idx) => {
                const Icon = serviceIcons[idx] ?? Globe;
                return (
                  <div
                    key={service.title}
                    className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon className="w-5 h-5 text-[#9a7b0a] dark:text-[#d4b43f] mb-3" aria-hidden="true" />
                    <h3 className="font-semibold text-base text-neutral-950 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.projects.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.projects.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.projects.headingAccent}</em>
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.projects.subtitle}
            </p>

            {/* Filter & Search Bar */}
            <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">
                  {t.projects.categoryLabel}:
                </span>
                <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-neutral-100 dark:bg-[#111115] border border-neutral-200 dark:border-neutral-800">
                  {projectCategories.map((cat) => {
                    const active = projectFilter === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setProjectFilter(cat.key)}
                        className={`relative px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          active
                            ? 'text-[#9a7b0a] dark:text-[#d4b43f]'
                            : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="project-filter-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-white dark:bg-[#1d1d24] shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{cat.label}</span>
                        <span className="relative z-10 ml-1.5 font-mono-num text-[11px] opacity-70">{cat.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={projectQuery}
                  onChange={(e) => setProjectQuery(e.target.value)}
                  placeholder={t.projects.searchPlaceholder}
                  aria-label={t.projects.searchPlaceholder}
                  className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111115] text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
                />
                {projectQuery && (
                  <button
                    type="button"
                    onClick={() => setProjectQuery('')}
                    aria-label={t.projects.clearFilters}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
              {t.projects.showingCount(filteredProjects.length, PROJECTS.length)}
            </div>

            {filteredProjects.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-10 text-center">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{t.projects.emptyState}</p>
                <button
                  type="button"
                  onClick={() => {
                    setProjectFilter('All');
                    setProjectQuery('');
                  }}
                  className="mt-4 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer"
                >
                  {t.projects.clearFilters}
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => {
                  const itemT = t.projects.items[project.id];
                  const isBentoWide =
                    projectFilter === 'All' &&
                    !projectQuery.trim() &&
                    (project.id === 'wru-clearance' ||
                      project.id === 'bank-ms' ||
                      project.id === 'employee-ms');

                  return (
                    <article
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className={`group rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] overflow-hidden cursor-pointer hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b43f] ${
                        isBentoWide
                          ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-[1fr_1.15fr]'
                          : 'flex flex-col'
                      } ${
                        project.featured
                          ? 'border-t-2 border-t-[#9a7b0a]/75 dark:border-t-[#d4b43f]/80'
                          : ''
                      }`}
                    >
                      <ProjectArtwork
                        project={project}
                        title={itemT.title}
                        clearanceLabels={t.projects.clearanceMockup}
                        className={isBentoWide ? 'h-52 md:h-full' : 'h-44'}
                      />

                      <div className="p-5 sm:p-6 flex-1 flex flex-col">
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

                        <h3
                          className={`font-display font-semibold text-neutral-950 dark:text-[#f2efe6] mt-1.5 leading-snug ${
                            isBentoWide ? 'text-2xl' : 'text-xl'
                          }`}
                        >
                          {itemT.title}
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                          {itemT.subtitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 flex-1">
                          {itemT.description}
                        </p>

                        {isBentoWide && itemT.highlights.length > 0 && (
                          <ul className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                            {itemT.highlights.slice(0, 2).map((hl) => (
                              <li key={hl} className="flex items-start gap-1.5">
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono-num text-neutral-500 dark:text-neutral-400 truncate">
                            {project.stack.join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#9a7b0a] dark:text-[#d4b43f] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                            <span>{t.projects.viewDetails}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Skills & GitHub Activity Section */}
        <SkillsAndActivity t={t} />

        {/* Academic Background & Leadership */}
        <section id="education" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.education.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.education.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.education.headingAccent}</em>
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.education.subtitle}
            </p>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {/* University Card */}
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 sm:p-8">
                <div className="text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                  {t.education.universityLocation}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-[#f2efe6] mt-2">
                  {t.education.degreeTitle}
                </h3>
                <div className="mt-2 font-mono-num text-sm font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                  {t.about.facts.levelValue} · 2022 – 2026
                </div>

                <div className="mt-6 pt-5 border-t border-neutral-200/80 dark:border-neutral-800/80">
                  <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-3">
                    {t.education.courseworkHeading}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                    {t.education.coursework.map((course) => (
                      <li key={course} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#9a7b0a] dark:text-[#d4b43f] mt-0.5">
                          ·
                        </span>
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-neutral-200/80 dark:border-neutral-800/80">
                  <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                    {t.education.careerFocusHeading}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {t.education.careerFocus.map((focus, idx) => (
                      <span key={focus} className="inline-flex items-center gap-4">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                            ·
                          </span>
                        )}
                        <span>{focus}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Learning & Community Column */}
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-[#f2efe6]">
                  {t.education.communityHeading}
                </h3>

                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6">
                  <div className="text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                    {t.education.codersOrg}
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white mt-1.5">
                    {t.education.codersTitle}
                  </h4>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {t.education.codersDesc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
                    {t.education.codersTags.join(' · ')}
                  </div>
                </div>

                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6">
                  <div className="text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                    {t.education.portfolioOrg}
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white mt-1.5">
                    {t.education.portfolioTitle}
                  </h4>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {t.education.portfolioDesc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
                    {t.education.portfolioTags.join(' · ')}
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering & Academic Progression Timeline */}
            <div className="mt-10 pt-8 border-t border-neutral-200/70 dark:border-neutral-800/70">
              <div className="text-xs font-mono-num text-neutral-500 dark:text-neutral-400 mb-4">
                {t.education.milestonesHeading}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.education.milestones.map((item, idx) => (
                  <div
                    key={item.year}
                    className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono-num text-xs text-[#9a7b0a] dark:text-[#d4b43f]">
                      <span className="font-semibold">{item.year}</span>
                      <span className="text-neutral-400 dark:text-neutral-500">0{idx + 1}</span>
                    </div>
                    <h4 className="font-semibold text-sm sm:text-base text-neutral-950 dark:text-white mt-2">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certs" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.certs.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.certs.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.certs.headingAccent}</em>
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.certs.subtitle}
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {CERTIFICATES.map((cert, idx) => {
                const certT = t.certs.items[cert.id];
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() =>
                      setSelectedCert({
                        title: certT.title,
                        issuer: certT.issuer,
                        year: cert.year,
                        image: cert.image,
                      })
                    }
                    className="group text-left rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-mono-num text-neutral-500 dark:text-neutral-400">
                      <span>{certT.issuer}</span>
                      <span>
                        0{idx + 1} · {cert.year}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-[#f2efe6] mt-2">
                      {certT.title}
                    </h3>
                    <div className="mt-4 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                      <img
                        src={cert.image}
                        alt={certT.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs font-medium text-[#9a7b0a] dark:text-[#d4b43f]">
                      <span>{t.certs.certificateLabel}</span>
                      <span className="inline-flex items-center gap-1">
                        <span>{t.certs.viewLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Completed Technical Tracks (3 additional verified credentials) */}
            <div className="mt-8">
              <div className="text-xs font-mono-num text-neutral-500 dark:text-neutral-400 mb-3">
                {t.certs.tracksHeading}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.certs.tracks.map((track) => (
                  <div
                    key={track.title}
                    className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-5 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-num text-[#9a7b0a] dark:text-[#d4b43f]">
                      <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{track.year}</span>
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base text-neutral-950 dark:text-white mt-2.5">
                      {track.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      {track.provider}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="workflow" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.workflow.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.workflow.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.workflow.headingAccent}</em>
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.workflow.subtitle}
            </p>

            <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-[#9a7b0a]/30 via-[#d4b43f]/50 to-[#9a7b0a]/30 pointer-events-none"
              />
              {t.workflow.steps.map((step, idx) => {
                const StepIcon = workflowIcons[idx] ?? Compass;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.28, delay: idx * 0.05 }}
                    className="relative rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#faf8f2] dark:bg-[#16161d] border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-[#9a7b0a] dark:text-[#d4b43f]">
                        <StepIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono-num text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#9a7b0a] dark:text-[#d4b43f]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.faq.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.faq.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.faq.headingAccent}</em>
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.faq.subtitle}
            </p>

            <div className="mt-8 space-y-3 max-w-4xl">
              {t.faq.items.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  className="group rounded-xl border border-neutral-200 dark:border-neutral-800 open:border-[#9a7b0a]/50 dark:open:border-[#d4b43f]/50 bg-white dark:bg-[#0e0e12] px-5 py-4 transition-colors"
                >
                  <summary className="cursor-pointer list-none font-semibold text-base text-neutral-950 dark:text-neutral-100 flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <ChevronRight
                      className="w-4 h-4 text-neutral-400 transition-transform group-open:rotate-90 shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#9a7b0a]/30 dark:border-[#d4b43f]/30 bg-white dark:bg-[#0e0e12] p-8 sm:p-12 text-center">
              <div aria-hidden="true" className="hero-ambient-glow absolute inset-0 pointer-events-none opacity-80" />
              <div className="relative z-10">
                <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f]">
                  {t.cta.kicker}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-neutral-950 dark:text-[#f2efe6] mt-2 text-balance">
                  {t.cta.headingLead}{' '}
                  <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.cta.headingAccent}</em>
                </h2>
                <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
                  {t.cta.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shadow-sm"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t.cta.emailBtn}</span>
                  </a>
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{t.cta.telegramBtn}</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] whitespace-nowrap"
                  >
                    <span>{t.cta.formBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-20 py-20 border-t border-neutral-200/70 dark:border-neutral-800/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <span className="block font-mono-num text-xs tracking-wide text-[#9a7b0a] dark:text-[#d4b43f] mb-2">
              {t.contact.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] text-balance">
              {t.contact.headingLead}{' '}
              <em className="italic text-[#9a7b0a] dark:text-[#d4b43f]">{t.contact.headingAccent}</em>
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.contact.subtitle}
            </p>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-6">
              {/* Contact Details Card */}
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800/80">
                    <div className="min-w-0">
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        {t.contact.emailLabel}
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block font-semibold text-sm sm:text-base text-neutral-950 dark:text-white truncate hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      aria-label={t.contact.copyLabel}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer shrink-0"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                          <span>{t.contact.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.contact.copyLabel}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-800/80">
                    <div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        {t.contact.phoneLabel}
                      </div>
                      <a
                        href={`tel:${PROFILE.phoneRaw}`}
                        className="font-mono-num font-semibold text-sm sm:text-base text-neutral-950 dark:text-white hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
                      >
                        {PROFILE.phoneDisplay}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phoneRaw)}
                      aria-label={t.contact.copyLabel}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer shrink-0"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                          <span>{t.contact.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.contact.copyLabel}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {t.contact.locationLabel}
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-neutral-950 dark:text-white mt-0.5">
                      {t.hero.locationText}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    {t.contact.profilesHeading}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-800 dark:text-neutral-200 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
                    >
                      GitHub
                    </a>
                    <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                      ·
                    </span>
                    <a
                      href={PROFILE.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-800 dark:text-neutral-200 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
                    >
                      Telegram
                    </a>
                    <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                      ·
                    </span>
                    <a
                      href={PROFILE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-800 dark:text-neutral-200 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
                    >
                      Facebook
                    </a>
                    <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                      ·
                    </span>
                    <a
                      href={PROFILE.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-800 dark:text-neutral-200 hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
                    >
                      TikTok
                    </a>
                  </div>
                </div>

                {!qrError && (
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                    <img
                      src={PROFILE.qrSrc}
                      alt={t.contact.qrAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setQrError(true)}
                      className="w-24 h-24 rounded-xl bg-white p-1.5 border border-neutral-200 shrink-0"
                    />
                    <div className="space-y-2.5">
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                        {t.contact.qrCaption}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy('link', window.location.href)}
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer transition-colors"
                        >
                          {copiedKey === 'link' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                              <span>{t.contact.linkCopiedLabel}</span>
                            </>
                          ) : (
                            <>
                              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.contact.copyLinkBtn}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadVcard}
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a] dark:hover:border-[#d4b43f] cursor-pointer transition-colors"
                        >
                          <Download className="w-3.5 h-3.5 text-[#9a7b0a] dark:text-[#d4b43f]" aria-hidden="true" />
                          <span>{t.contact.saveVcardBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Message Form Card */}
              <form
                onSubmit={handleSendMessage}
                noValidate
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e0e12] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <h3 className="font-display text-2xl font-semibold text-neutral-950 dark:text-[#f2efe6]">
                    {t.contact.formHeading}
                  </h3>
                  <span className="font-mono-num text-xs text-neutral-500 dark:text-neutral-400">
                    * {t.contact.requiredNote}
                  </span>
                </div>

                {/* Interactive Quick Inquiry Topic Selector */}
                <div className="mb-5">
                  <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">
                    {t.contact.topicSelectorLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.contact.topicOptions.map((topic) => {
                      const activeTopic = formSubject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setFormSubject(topic)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            activeTopic
                              ? 'border-[#9a7b0a] dark:border-[#d4b43f] bg-[#d4b43f]/15 text-[#8a6d06] dark:text-[#d4b43f]'
                              : 'border-neutral-200 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#131318] text-neutral-700 dark:text-neutral-300 hover:border-[#9a7b0a]/50 dark:hover:border-[#d4b43f]/50'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1.5"
                    >
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#131318] text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1.5"
                    >
                      {t.contact.emailInputLabel} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#131318] text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1.5"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#131318] text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-medium text-neutral-600 dark:text-neutral-400"
                    >
                      {t.contact.messageLabel} *
                    </label>
                    <span
                      className={`font-mono-num ${
                        formError
                          ? 'text-red-500 font-medium'
                          : 'text-neutral-500 dark:text-neutral-400'
                      }`}
                    >
                      {t.contact.minCharsHint(formMessage.trim().length)}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formMessage}
                    onChange={(e) => {
                      setFormMessage(e.target.value);
                      if (formError) setFormError(false);
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#faf8f2]/70 dark:bg-[#131318] text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#9a7b0a] dark:focus:border-[#d4b43f]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-red-500">
                    {t.contact.validationError}
                  </p>
                )}

                {formSent && !formError && (
                  <p role="status" className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {t.contact.formSentNotice}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-6 w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.submitBtn}</span>
                </button>

                <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                  {t.contact.submitHelper}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div className="text-center md:text-left">
            <div className="font-display text-lg font-semibold text-neutral-950 dark:text-[#f2efe6]">
              {PROFILE.shortName}
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              {t.footer.tagline}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            {[
              { id: 'about', label: t.nav.about },
              { id: 'projects', label: t.nav.projects },
              { id: 'skills', label: t.nav.skills },
              { id: 'education', label: t.nav.education },
              { id: 'certs', label: t.nav.certifications },
              { id: 'contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="text-center md:text-right space-y-1.5">
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
              >
                GitHub
              </a>
              <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                ·
              </span>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
              >
                Telegram
              </a>
              <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                ·
              </span>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                ·
              </span>
              <a
                href={PROFILE.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9a7b0a] dark:hover:text-[#d4b43f]"
              >
                TikTok
              </a>
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              {t.footer.rights}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] px-4 py-2.5 rounded-xl border border-[#9a7b0a]/40 dark:border-[#d4b43f]/40 bg-neutral-950 text-white dark:bg-[#14141a] dark:text-[#f2efe6] text-xs sm:text-sm font-medium shadow-xl flex items-center gap-2 whitespace-nowrap"
          >
            <Check className="w-4 h-4 text-[#d4b43f] shrink-0" aria-hidden="true" />
            <span>{toastText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="no-print fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateModal
        cert={selectedCert}
        closeLabel={t.projects.closeModal}
        openOriginalLabel={t.certs.openOriginalLabel}
        onClose={() => setSelectedCert(null)}
      />
      <ResumeModal open={cvOpen} t={t} onClose={() => setCvOpen(false)} />
      <CliModal
        open={cliOpen}
        t={t}
        onClose={() => setCliOpen(false)}
        onOpenCv={() => setCvOpen(true)}
        onDownloadVcard={handleDownloadVcard}
      />
      <CommandPalette
        open={paletteOpen}
        t={t}
        onClose={() => setPaletteOpen(false)}
        onChangeLanguage={setLanguage}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenCli={() => setCliOpen(true)}
        onOpenCv={() => setCvOpen(true)}
        onCopyEmail={() => handleCopy('email', PROFILE.email)}
        onCopyLink={() => handleCopy('link', window.location.href)}
        onDownloadVcard={handleDownloadVcard}
        onSelectProject={(project) => setSelectedProject(project)}
      />
      </div>
    </MotionConfig>
  );
}
