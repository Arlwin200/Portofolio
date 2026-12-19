import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import koiBlack from '../assets/koi-black.png';
import koiWhite from '../assets/koi-white.png';

/**
 * Menampilkan ilustrasi koi hitam & putih Yin-Yang milik pengguna
 * dengan efek riak air real-time (SVG displacement filter),
 * gerak orbit mengapung lembut, dan paralaks kursor interaktif.
 */
export default function YinYangArtwork({ theme = 'dark', onToggleTheme }) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 16 });
  };

  const handleLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const isDark = theme === 'dark';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      onClick={onToggleTheme}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggleTheme?.();
        }
      }}
      title="Click to switch between Yin (Dark) and Yang (Light) mode"
      aria-label="Interactive black and white Yin Yang koi illustration"
      className="group relative mx-auto flex aspect-square w-[min(76vw,290px)] cursor-pointer select-none items-center justify-center sm:w-[420px] lg:w-[495px]"
    >
      {/* SVG Filter untuk efek gelombang air halus pada sirip koi */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="koi-water-ripple" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="11s"
                values="0.010 0.016;0.015 0.022;0.010 0.016"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={hovered ? '9' : '5.5'}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Halo Yin-Yang melingkar di belakang koi */}
      <div
        className={`pointer-events-none absolute inset-[6%] rounded-full border transition-all duration-700 ${
          isDark
            ? 'border-white/10 bg-[radial-gradient(circle_at_60%_35%,rgba(220,232,255,0.11),rgba(10,12,18,0.0)_68%)]'
            : 'border-black/10 bg-[radial-gradient(circle_at_35%_65%,rgba(20,22,28,0.08),rgba(245,243,238,0.0)_68%)]'
        }`}
      />

      {/* Cincin orbit putus-putus berputar lambat */}
      <svg
        viewBox="0 0 400 400"
        className={`pointer-events-none absolute inset-0 h-full w-full animate-yinyang-orbit transition-opacity duration-700 ${
          isDark ? 'opacity-25' : 'opacity-20'
        }`}
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="192"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="3 11"
        />
        <circle cx="200" cy="8" r="3" fill="currentColor" />
        <circle cx="200" cy="392" r="3" fill="currentColor" />
      </svg>

      {/* Lambang Yin-Yang kecil transparan di pusat sebagai poros keseimbangan */}
      <motion.div
        animate={{ rotate: isDark ? 0 : 180, scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute z-0 h-16 w-16 rounded-full opacity-[0.14]"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M50,2 A48,48 0 0,1 50,98 A24,24 0 0,1 50,50 A24,24 0 0,0 50,2 Z"
            fill="currentColor"
          />
          <circle cx="50" cy="26" r="6" fill="currentColor" />
          <circle cx="50" cy="74" r="6" fill={isDark ? '#070709' : '#f5f3ee'} />
        </svg>
      </motion.div>

      {/* Pasangan Koi Hitam & Putih dari gambar referensi */}
      <motion.div
        animate={{
          x: tilt.x * 0.55,
          y: tilt.y * 0.55,
          rotate: hovered ? 2.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="relative z-10 h-full w-full"
        style={{ filter: 'url(#koi-water-ripple)' }}
      >
        {/* Ikan Koi Hitam (Yin — kiri bawah) */}
        <div
          className={`absolute left-[1%] top-[4%] h-[92%] w-[54%] animate-koi-black transition-all duration-700 ${
            isDark
              ? 'opacity-90 brightness-110 contrast-110 drop-shadow-[0_0_24px_rgba(255,255,255,0.12)]'
              : 'opacity-100 drop-shadow-[0_14px_26px_rgba(0,0,0,0.22)]'
          }`}
        >
          <img
            src={koiBlack}
            alt="Black Koi (Yin)"
            draggable="false"
            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {/* White Koi (Yang — top right) */}
        <div
          className={`absolute right-[1%] top-[4%] h-[92%] w-[54%] animate-koi-white transition-all duration-700 ${
            isDark
              ? 'opacity-100 brightness-110 drop-shadow-[0_0_32px_rgba(215,230,255,0.34)]'
              : 'opacity-95 contrast-105 drop-shadow-[0_14px_24px_rgba(70,84,115,0.28)]'
          }`}
        >
          <img
            src={koiWhite}
            alt="White Koi (Yang)"
            draggable="false"
            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </motion.div>

      {/* Subtle hover hint */}
      <div
        className={`pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
          hovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        } ${
          isDark
            ? 'border-white/15 bg-black/60 text-zinc-200'
            : 'border-black/15 bg-white/75 text-zinc-800'
        }`}
      >
        Click: {isDark ? 'Yang Mode (Light)' : 'Yin Mode (Dark)'}
      </div>
    </div>
  );
}
