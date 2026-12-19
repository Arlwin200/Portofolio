import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Moon, Sun } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
}) {
  const isDark = theme === 'dark';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-2 sm:top-6 sm:px-3">
      <nav
        aria-label="Primary navigation"
        className="glass-surface pointer-events-auto flex max-w-[calc(100vw-16px)] items-center gap-0.5 rounded-full px-1.5 py-1 shadow-[0_14px_45px_-20px_rgba(0,0,0,0.45)] sm:gap-1.5 sm:px-2.5 sm:py-1.5"
      >
        {/* Small Yin-Yang emblem */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="Back to top"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-500 hover:rotate-180 sm:h-8 sm:w-8"
        >
          <svg viewBox="0 0 100 100" className="h-4 w-4 sm:h-5 sm:w-5">
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="6" />
            <path
              d="M50,4 A46,46 0 0,1 50,96 A23,23 0 0,1 50,50 A23,23 0 0,0 50,4 Z"
              fill="currentColor"
            />
            <circle cx="50" cy="27" r="7" fill="currentColor" />
            <circle cx="50" cy="73" r="7" fill={isDark ? '#0e0e13' : '#faf9f6'} />
          </svg>
        </button>

        {/* Menu utama (4 halaman esensial saja) */}
        <div className="flex items-center gap-0 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium transition-colors sm:px-3.5 sm:py-1.5 sm:text-[13px] ${
                  active
                    ? isDark
                      ? 'text-ink-950'
                      : 'text-washi-50'
                    : isDark
                      ? 'text-zinc-400 hover:text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      isDark ? 'bg-washi-100' : 'bg-ink-900'
                    }`}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <span
          className={`mx-0.5 hidden h-4 w-px sm:mx-1 sm:block ${isDark ? 'bg-white/15' : 'bg-black/15'}`}
          aria-hidden="true"
        />

        {/* Yin (Dark) / Yang (Light) theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Switch to Yang (Light)' : 'Switch to Yin (Dark)'}
          aria-label="Toggle Yin or Yang theme"
          className={`flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-full border px-2 font-mono text-[10px] uppercase tracking-widest transition-colors sm:h-8 sm:px-3 ${
            isDark
              ? 'border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10'
              : 'border-black/15 bg-black/5 text-zinc-800 hover:bg-black/10'
          }`}
        >
          {isDark ? <Moon className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> : <Sun className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
          <span className="hidden sm:inline">{isDark ? 'Yin' : 'Yang'}</span>
        </button>

        {/* Ambient pond sound toggle */}
        <button
          type="button"
          onClick={onToggleSound}
          title={soundOn ? 'Mute ambient sound' : 'Play ambient zen sound'}
          aria-label="Toggle ambient sound"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-8 sm:w-8 ${
            soundOn
              ? isDark
                ? 'border-white/40 bg-white/15 text-white'
                : 'border-black/40 bg-black/15 text-black'
              : isDark
                ? 'border-white/10 text-zinc-400 hover:text-white'
                : 'border-black/10 text-zinc-600 hover:text-black'
          }`}
        >
          {soundOn ? <Volume2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> : <VolumeX className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
        </button>
      </nav>
    </header>
  );
}
