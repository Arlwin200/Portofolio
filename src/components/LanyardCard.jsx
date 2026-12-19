import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import profilePhoto from '../assets/profile.jpg';

/**
 * Interactive draggable & 3D flippable Developer ID Pass card
 * featuring Ariel's portrait styled to harmonize with the Yin-Yang aesthetic.
 */
export default function LanyardCard({ theme }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 14, ry: nx * 16 });
  };

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative flex flex-col items-center pt-6 lg:pt-8">
      {/* Lanyard strap */}
      <div
        className={`h-12 w-3.5 rounded-t-sm border-x border-t opacity-75 ${
          isDark
            ? 'border-white/20 bg-gradient-to-b from-zinc-900 to-zinc-800'
            : 'border-black/20 bg-gradient-to-b from-zinc-200 to-zinc-300'
        }`}
      />
      {/* Metal clip */}
      <div
        className={`h-3 w-7 rounded-sm border ${
          isDark ? 'border-white/25 bg-zinc-700' : 'border-black/25 bg-zinc-400'
        }`}
      />

      {/* Draggable & Flippable Card */}
      <motion.div
        drag
        dragConstraints={{ left: -24, right: 24, top: -10, bottom: 24 }}
        dragElastic={0.25}
        whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
        animate={{ rotateZ: tilt.ry * 0.25 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        onClick={() => setFlipped((f) => !f)}
        className="perspective-1200 group relative -mt-0.5 cursor-pointer select-none"
      >
        <motion.div
          animate={{
            rotateY: (flipped ? 180 : 0) + tilt.ry,
            rotateX: tilt.rx,
          }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          className="preserve-3d relative h-[400px] w-[280px] sm:h-[420px] sm:w-[298px]"
        >
          {/* Front Side — Portrait & Identity */}
          <div
            className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border p-5 shadow-2xl ${
              isDark
                ? 'border-white/15 bg-gradient-to-br from-[#15151b] via-[#0c0c10] to-[#08080a] text-washi-100'
                : 'border-black/15 bg-gradient-to-br from-white via-washi-50 to-washi-200 text-ink-900'
            }`}
          >
            {/* Slot hole */}
            <div
              className={`mx-auto h-2 w-12 rounded-full border ${
                isDark ? 'border-white/20 bg-black' : 'border-black/20 bg-washi-200'
              }`}
            />

            {/* Card header */}
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] opacity-65">
              <span>ID · 2024</span>
              <span>YIN / YANG</span>
            </div>

            {/* Portrait Photo Frame (monochrome by default, natural color on hover!) */}
            <div className="relative my-3 aspect-square w-full overflow-hidden rounded-2xl border border-current/15 bg-black/20">
              <img
                src={profilePhoto}
                alt={PROFILE.name}
                draggable="false"
                className="h-full w-full object-cover object-top grayscale contrast-[1.08] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
              />
              {/* Subtle vignette blending cleanly into card */}
              <div
                className={`pointer-events-none absolute inset-0 ${
                  isDark
                    ? 'bg-gradient-to-t from-black/60 via-transparent to-transparent'
                    : 'bg-gradient-to-t from-black/30 via-transparent to-transparent'
                }`}
              />
              <span className="absolute bottom-2.5 left-3 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {PROFILE.roleBadge}
              </span>
            </div>

            {/* Identity */}
            <div>
              <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">
                {PROFILE.name}
              </h3>
              <p className="mt-0.5 text-xs opacity-65">Universitas Pamulang · Informatics</p>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-current/10 pt-2.5 font-mono text-[10px] opacity-60">
              <span>West Jakarta</span>
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3 w-3" /> flip card
              </span>
            </div>
          </div>

          {/* Back Side — Philosophy & Quick Contact */}
          <div
            style={{ transform: 'rotateY(180deg)' }}
            className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-2xl ${
              isDark
                ? 'border-white/15 bg-gradient-to-br from-washi-100 via-washi-50 to-washi-200 text-ink-900'
                : 'border-black/15 bg-gradient-to-br from-[#14141a] via-[#0b0b0f] to-[#070709] text-washi-100'
            }`}
          >
            <div
              className={`mx-auto h-2 w-12 rounded-full border ${
                isDark ? 'border-black/20 bg-washi-200' : 'border-white/20 bg-black'
              }`}
            />

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">
                MINDSET
              </p>
              <p className="mt-2 font-serif text-3xl italic leading-snug">
                &ldquo;Stay curious, think critically, and build with security in mind.&rdquo;
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-current/10 pb-2">
                <span className="opacity-60">Status</span>
                <span className="font-medium">Active Student</span>
              </div>
              <div className="flex justify-between border-b border-current/10 pb-2">
                <span className="opacity-60">Interests</span>
                <span className="font-medium">Cybersecurity &amp; AI</span>
              </div>
              <div className="flex justify-between border-b border-current/10 pb-2">
                <span className="opacity-60">University</span>
                <span className="font-medium">Unpam (2024–Now)</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 font-mono text-[11px] uppercase tracking-wider transition-transform active:scale-95 ${
                isDark ? 'bg-ink-900 text-washi-50' : 'bg-washi-100 text-ink-950'
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Email Copied!' : 'Copy Email'}
            </button>
          </div>
        </motion.div>
      </motion.div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
        Hover for color · drag or click to flip
      </p>
    </div>
  );
}
