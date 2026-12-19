import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Copy,
  Check,
  Github,
  Mail,
  LayoutGrid,
  List,
  Send,
  Sparkles,
  GraduationCap,
  Compass,
  Waves,
  Image as ImageIcon,
  Layers,
  FolderGit2,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  TECH_STACK,
} from './data/portfolio';
import { zenAudio } from './utils/sound';
import Navbar from './components/Navbar';
import KoiPondCanvas from './components/KoiPondCanvas';
import YinYangArtwork from './components/YinYangArtwork';
import LanyardCard from './components/LanyardCard';
import ProjectVisual from './components/ProjectVisual';
import ProjectModal from './components/ProjectModal';

const POND_MODES = [
  { id: 'hybrid', label: 'Hybrid', icon: Layers, title: 'Koi Artwork + Swimming Koi' },
  { id: 'artwork', label: 'Artwork', icon: ImageIcon, title: 'Yin-Yang Koi Illustration' },
  { id: 'pond', label: 'Pond', icon: Waves, title: 'Live Swimming Koi Simulation' },
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('koi-theme') || 'dark';
  });
  const [pondMode, setPondMode] = useState('hybrid');
  const [soundOn, setSoundOn] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [inkPulseKey, setInkPulseKey] = useState(0);

  // Typewriter role state
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Work & Skills state (defaults to Skills when Projects is empty so section feels full)
  const [workTab, setWorkTab] = useState(PROJECTS.length > 0 ? 'projects' : 'stack');
  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);

  // Contact UI state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const isDark = theme === 'dark';

  // Apply Yin (dark) / Yang (light) theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('koi-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    setInkPulseKey((k) => k + 1);
    zenAudio.playRipple(0.9);
  };

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      zenAudio.setEnabled(next);
      return next;
    });
  };

  useEffect(() => {
    return () => zenAudio.setEnabled(false);
  }, []);

  // Typewriter animation
  useEffect(() => {
    const current = PROFILE.roles[roleIdx % PROFILE.roles.length];
    let timer;
    if (!deleting && typed.length < current.length) {
      timer = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 54);
    } else if (!deleting && typed.length === current.length) {
      timer = setTimeout(() => setDeleting(true), 1750);
    } else if (deleting && typed.length > 0) {
      timer = setTimeout(() => setTyped(current.slice(0, typed.length - 1)), 28);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % PROFILE.roles.length);
    }
    return () => clearTimeout(timer);
  }, [typed, deleting, roleIdx]);

  // Track active nav section on scroll
  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredProjects =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setFormSent(true);
    zenAudio.playRipple(0.8);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setFormSent(false), 5000);
  };

  const socials = [
    { icon: Github, href: PROFILE.githubUrl, label: 'GitHub' },
    { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {/* Subtle washi paper / obsidian sumi grain texture */}
      <div className="washi-grain" aria-hidden="true" />

      {/* Ink ripple wave on Yin <-> Yang theme toggle */}
      {inkPulseKey > 0 && (
        <span
          key={inkPulseKey}
          aria-hidden="true"
          className={`ink-pulse pointer-events-none fixed left-1/2 top-1/2 z-[55] h-[55vmax] w-[55vmax] -translate-x-1/2 -translate-y-1/2 rounded-full ${
            isDark ? 'bg-black' : 'bg-white'
          }`}
        />
      )}

      {/* Interactive Yin-Yang Black & White Koi Canvas */}
      <KoiPondCanvas theme={theme} mode={pondMode} />

      {/* Floating Glass Pill Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollTo}
        theme={theme}
        onToggleTheme={toggleTheme}
        soundOn={soundOn}
        onToggleSound={toggleSound}
      />

      <main className="relative z-10">
        {/* ======================================================
            01 / HOME (HERO / YIN & YANG KOI STAGE)
            ====================================================== */}
        <section
          id="home"
          className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-8 pt-20 sm:px-10 sm:pb-10 sm:pt-24"
        >
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-6">
            {/* Left Intro Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 min-w-0 lg:order-1 lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--pill-bg)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)] backdrop-blur-md">
                <Sparkles className="h-3 w-3 opacity-80" />
                <span>{PROFILE.heroEyebrow}</span>
              </div>

              <h1 className="font-display mt-5 text-[clamp(2.15rem,5.2vw,4.55rem)] font-semibold leading-[1.03] tracking-[-0.035em] sm:mt-6">
                {PROFILE.heroTitleLine1}{' '}
                <span className="font-serif text-[1.1em] font-normal italic tracking-normal">
                  {PROFILE.heroTitleItalic}
                </span>
                <br />
                {PROFILE.heroTitleLine2}
              </h1>

              {/* Typewriter Role */}
              <div className="mt-4 flex h-7 items-center font-mono text-xs tracking-wide text-[var(--fg-muted)] sm:text-sm">
                <span>{typed}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-current"
                />
              </div>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {PROFILE.heroBio}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all active:scale-95 ${
                    isDark
                      ? 'bg-washi-100 text-ink-950 hover:bg-white'
                      : 'bg-ink-900 text-washi-50 hover:bg-black'
                  }`}
                >
                  {PROFILE.ctaPrimary}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="glass-surface inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all hover:border-[var(--border-strong)] active:scale-95"
                >
                  {PROFILE.ctaSecondary}
                </button>
              </div>

              {/* Social Links */}
              <div className="mt-9 flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                  Connect
                </span>
                <div className="flex items-center gap-2">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      aria-label={label}
                      title={label}
                      className="glass-surface flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Visual Column — Yin-Yang Koi Artwork */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`order-1 flex min-w-0 items-center justify-center transition-all duration-700 lg:order-2 lg:col-span-6 ${
                pondMode === 'pond'
                  ? 'pointer-events-none scale-95 opacity-0'
                  : 'scale-100 opacity-100'
              }`}
            >
              <YinYangArtwork theme={theme} onToggleTheme={toggleTheme} />
            </motion.div>
          </div>

          {/* Bottom Interactive Control Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-4 sm:mt-10 sm:flex-row sm:items-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              Move or click anywhere in the water to guide the koi
            </p>

            {/* Koi Visual Mode Switcher */}
            <div
              className="glass-surface inline-flex items-center gap-1 rounded-full p-1"
              role="group"
              aria-label="Koi visual mode"
            >
              {POND_MODES.map(({ id, label, icon: Icon, title }) => {
                const active = pondMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    title={title}
                    onClick={() => setPondMode(id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      active
                        ? isDark
                          ? 'bg-washi-100 text-ink-950'
                          : 'bg-ink-900 text-washi-50'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            02 / ABOUT
            ====================================================== */}
        <section
          id="about"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="grid items-start gap-12 lg:grid-cols-12"
          >
            {/* Left: Bio + Highlights + Education & Focus Areas */}
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                02 / About
              </p>
              <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl">
                {PROFILE.aboutTitleLine1}{' '}
                <span className="font-serif text-[1.08em] font-normal italic tracking-normal">
                  {PROFILE.aboutTitleItalic}
                </span>
                <br />
                {PROFILE.aboutTitleLine2}
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {PROFILE.aboutBio.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* 3 Authentic Highlights */}
              <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {PROFILE.highlights.map((item) => (
                  <div key={item.label} className="card-surface rounded-2xl p-4 sm:p-5">
                    <div className="font-serif text-3xl italic tracking-tight sm:text-5xl">
                      {item.value}
                    </div>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)] sm:text-[10px]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="card-surface mt-6 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <div className="mt-4 space-y-4">
                  {PROFILE.education.map((edu) => (
                    <div key={edu.title} className="border-l border-[var(--border-strong)] pl-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        {edu.period}
                      </p>
                      <h3 className="font-display mt-1 text-base font-semibold">{edu.title}</h3>
                      <p className="text-sm text-[var(--fg-muted)]">{edu.place}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]/85">
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Areas of Interest */}
              <div className="card-surface mt-4 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  <Compass className="h-4 w-4" />
                  <span>Areas of Interest</span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {PROFILE.interests.map((item) => (
                    <div key={item.title} className="border-l border-[var(--border-strong)] pl-3.5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                        {item.tag}
                      </p>
                      <h3 className="font-display mt-0.5 text-sm font-semibold">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive Lanyard ID Pass with Ariel's Portrait */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <LanyardCard theme={theme} />
            </div>
          </motion.div>
        </section>

        {/* ======================================================
            03 / PROJECTS & SKILLS
            ====================================================== */}
        <section
          id="projects"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                  03 / Work &amp; Skills
                </p>
                <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Selected{' '}
                  <span className="font-serif text-[1.08em] font-normal italic tracking-normal">
                    skills
                  </span>{' '}
                  &amp; future work.
                </h2>
              </div>

              {/* Tab Switcher: Skills & Tools / Projects */}
              <div className="glass-surface inline-flex self-start rounded-full p-1">
                {[
                  { id: 'stack', label: 'Skills & Tools' },
                  { id: 'projects', label: 'Projects' },
                ].map((tab) => {
                  const active = workTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setWorkTab(tab.id)}
                      className={`relative rounded-full px-5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? isDark
                            ? 'text-ink-950'
                            : 'text-washi-50'
                          : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="work-tab-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className={`absolute inset-0 -z-10 rounded-full ${
                            isDark ? 'bg-washi-100' : 'bg-ink-900'
                          }`}
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {workTab === 'projects' ? (
                <motion.div
                  key="tab-projects"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-10"
                >
                  {PROJECTS.length === 0 ? (
                    /* Clean editorial empty state while projects are in progress */
                    <div className="card-surface flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center sm:px-12">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-full border ${
                          isDark
                            ? 'border-white/15 bg-white/5 text-washi-100'
                            : 'border-black/15 bg-black/5 text-ink-900'
                        }`}
                      >
                        <FolderGit2 className="h-7 w-7 opacity-80" />
                      </div>
                      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-muted)]">
                        In Progress
                      </p>
                      <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                        Projects{' '}
                        <span className="font-serif font-normal italic">coming soon.</span>
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                        I am currently learning and preparing my first documented projects in
                        Cybersecurity, Artificial Intelligence, and Web Development. New work will
                        be added here soon.
                      </p>
                      <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setWorkTab('stack')}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform active:scale-95 ${
                            isDark ? 'bg-washi-100 text-ink-950' : 'bg-ink-900 text-washi-50'
                          }`}
                        >
                          View Skills &amp; Tools <ArrowRight className="h-4 w-4" />
                        </button>
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--border-strong)]"
                        >
                          <Github className="h-4 w-4" /> GitHub
                        </a>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Filter bar & Grid/List toggle */}
                      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {PROJECT_CATEGORIES.map((cat) => {
                            const active = category === cat;
                            return (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => setCategory(cat)}
                                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                                  active
                                    ? isDark
                                      ? 'border-white bg-washi-100 text-ink-950'
                                      : 'border-black bg-ink-900 text-washi-50'
                                    : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]'
                                }`}
                              >
                                {cat}
                              </button>
                            );
                          })}
                        </div>

                        <div className="glass-surface inline-flex items-center gap-1 rounded-full p-1">
                          <button
                            type="button"
                            onClick={() => setViewMode('grid')}
                            aria-label="Grid view"
                            className={`rounded-full p-2 transition-colors ${
                              viewMode === 'grid'
                                ? isDark
                                  ? 'bg-washi-100 text-ink-950'
                                  : 'bg-ink-900 text-washi-50'
                                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                            }`}
                          >
                            <LayoutGrid className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewMode('list')}
                            aria-label="List view"
                            className={`rounded-full p-2 transition-colors ${
                              viewMode === 'list'
                                ? isDark
                                  ? 'bg-washi-100 text-ink-950'
                                  : 'bg-ink-900 text-washi-50'
                                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                            }`}
                          >
                            <List className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {viewMode === 'grid' ? (
                        <div className="grid gap-6 md:grid-cols-2">
                          {filteredProjects.map((proj) => (
                            <motion.article
                              layout
                              key={proj.id}
                              onClick={() => setSelectedProject(proj)}
                              whileHover={{ y: -4 }}
                              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                              className="card-surface group cursor-pointer rounded-3xl p-5 transition-colors hover:border-[var(--border-strong)]"
                            >
                              <ProjectVisual type={proj.visual} index={proj.index} theme={theme} />
                              <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                                <span>
                                  {proj.category} · {proj.year}
                                </span>
                                <span className="inline-flex items-center gap-1 group-hover:text-[var(--fg)]">
                                  Details <ArrowUpRight className="h-3.5 w-3.5" />
                                </span>
                              </div>
                              <h3 className="mt-2 font-serif text-3xl italic tracking-tight">
                                {proj.title}
                              </h3>
                              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                                {proj.summary}
                              </p>
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {proj.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </motion.article>
                          ))}
                        </div>
                      ) : (
                        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                          {filteredProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => setSelectedProject(proj)}
                              className="group flex w-full flex-col justify-between gap-3 py-6 text-left transition-all hover:px-2 sm:flex-row sm:items-center"
                            >
                              <div className="flex items-baseline gap-4">
                                <span className="font-mono text-xs text-[var(--fg-muted)]">
                                  {proj.index}
                                </span>
                                <div>
                                  <h3 className="font-serif text-2xl italic tracking-tight sm:text-3xl">
                                    {proj.title}
                                  </h3>
                                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                                    {proj.summary}
                                  </p>
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-4 pl-8 sm:pl-0">
                                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                                  {proj.category} · {proj.year}
                                </span>
                                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="tab-stack"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4"
                >
                  {TECH_STACK.map((item) => (
                    <div
                      key={item.name}
                      className="card-surface group flex flex-col justify-between rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-[var(--border-strong)]"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-xs font-medium ${
                            isDark
                              ? 'border-white/15 bg-white/5 text-washi-100'
                              : 'border-black/15 bg-black/5 text-ink-900'
                          }`}
                        >
                          {item.code}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--fg-muted)] sm:text-[10px]">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="font-display mt-6 text-base font-semibold tracking-tight">
                        {item.name}
                      </h3>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ======================================================
            04 / CONTACT
            ====================================================== */}
        <section
          id="contact"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 pt-24 sm:px-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="grid gap-12 lg:grid-cols-12"
          >
            {/* Left: Connect & Copy Email */}
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                04 / Contact
              </p>
              <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl">
                Let&apos;s connect &amp;
                <br />
                <span className="font-serif text-[1.08em] font-normal italic tracking-normal">
                  grow
                </span>{' '}
                together.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--fg-muted)]">
                Interested in Cybersecurity, AI, or web development? Feel free to reach out for
                discussions, learning opportunities, or collaboration.
              </p>

              {/* Status badge */}
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--fg-muted)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
                </span>
                {PROFILE.availability}
              </div>

              {/* Copy Email Button */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-transform active:scale-95 ${
                    isDark ? 'bg-washi-100 text-ink-950' : 'bg-ink-900 text-washi-50'
                  }`}
                >
                  {copiedEmail ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedEmail ? 'Email copied!' : PROFILE.email}
                </button>
              </div>

              {/* Social Buttons */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Minimalist Message Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="card-surface space-y-5 rounded-3xl p-6 sm:p-8"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--fg-muted)]/60 focus:border-[var(--border-strong)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--fg-muted)]/60 focus:border-[var(--border-strong)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Say hello or share an idea..."
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--fg-muted)]/60 focus:border-[var(--border-strong)]"
                  />
                </div>

                <button
                  type="submit"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-transform active:scale-[0.98] ${
                    isDark
                      ? 'bg-washi-100 text-ink-950 hover:bg-white'
                      : 'bg-ink-900 text-washi-50 hover:bg-black'
                  }`}
                >
                  {formSent ? (
                    <>
                      <Check className="h-4 w-4" /> Message Sent (Demo)
                    </>
                  ) : (
                    <>
                      Send Message <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                {formSent && (
                  <p className="text-center text-xs text-[var(--fg-muted)]">
                    Demo mode is active — connect Formspree or EmailJS later to receive emails
                    directly.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[var(--border)] px-5 py-8 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--fg-muted)]">
            <svg viewBox="0 0 100 100" className="h-4 w-4 animate-spin-slow">
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="6" />
              <path
                d="M50,4 A46,46 0 0,1 50,96 A23,23 0 0,1 50,50 A23,23 0 0,0 50,4 Z"
                fill="currentColor"
              />
              <circle cx="50" cy="27" r="7" fill="currentColor" />
              <circle cx="50" cy="73" r="7" fill={isDark ? '#070709' : '#f5f3ee'} />
            </svg>
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        theme={theme}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
