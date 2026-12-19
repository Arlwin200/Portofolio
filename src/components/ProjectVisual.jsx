import React from 'react';

/**
 * Ilustrasi sampul projek bergaya monokrom editorial berbasis SVG
 * (ringan, tajam di layar Retina, dan tidak bergantung pada link gambar luar).
 */
export default function ProjectVisual({ type = 'ripple', index = '01', theme = 'dark' }) {
  const isDark = theme === 'dark';
  const stroke = isDark ? 'rgba(244,243,239,0.28)' : 'rgba(17,17,20,0.24)';
  const strong = isDark ? 'rgba(244,243,239,0.88)' : 'rgba(17,17,20,0.88)';
  const soft = isDark ? 'rgba(244,243,239,0.08)' : 'rgba(17,17,20,0.06)';

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border transition-colors ${
        isDark
          ? 'border-white/10 bg-gradient-to-br from-[#121218] via-[#0c0c10] to-[#08080a]'
          : 'border-black/10 bg-gradient-to-br from-white via-washi-100 to-washi-200'
      }`}
    >
      <svg viewBox="0 0 400 250" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]">
        {type === 'ripple' && (
          <g fill="none">
            {[28, 56, 84, 112, 144].map((r, i) => (
              <circle
                key={r}
                cx="200"
                cy="125"
                r={r}
                stroke={i === 1 ? strong : stroke}
                strokeWidth={i === 1 ? '1.3' : '0.9'}
                strokeDasharray={i % 2 === 0 ? 'none' : '4 8'}
              />
            ))}
            <circle cx="200" cy="125" r="10" fill={strong} />
            <circle cx="156" cy="92" r="4" fill={stroke} />
          </g>
        )}

        {type === 'orbit' && (
          <g fill="none">
            <circle cx="200" cy="125" r="82" stroke={stroke} strokeDasharray="3 8" />
            <path
              d="M200,43 A82,82 0 0,1 200,207 A41,41 0 0,1 200,125 A41,41 0 0,0 200,43 Z"
              fill={soft}
              stroke={strong}
              strokeWidth="1.2"
            />
            <circle cx="200" cy="84" r="7" fill={strong} />
            <circle cx="200" cy="166" r="7" stroke={strong} strokeWidth="1.4" />
            <circle cx="200" cy="125" r="118" stroke={stroke} strokeWidth="0.7" />
          </g>
        )}

        {type === 'grid' && (
          <g>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={64 + col * 48}
                  y={42 + row * 44}
                  width="34"
                  height="30"
                  rx="6"
                  fill={(row + col) % 5 === 0 ? strong : soft}
                  stroke={stroke}
                  strokeWidth="0.8"
                />
              ))
            )}
          </g>
        )}

        {type === 'waves' && (
          <g fill="none">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M -10 ${78 + i * 20} C 90 ${36 + i * 20}, 170 ${136 + i * 16}, 260 ${
                  82 + i * 18
                } S 360 ${44 + i * 20}, 420 ${96 + i * 16}`}
                stroke={i === 2 ? strong : stroke}
                strokeWidth={i === 2 ? '1.6' : '0.9'}
              />
            ))}
          </g>
        )}
      </svg>

      {/* Nomor indeks di sudut kiri atas */}
      <span
        className={`absolute left-3.5 top-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-widest backdrop-blur-md ${
          isDark
            ? 'border-white/15 bg-black/45 text-zinc-200'
            : 'border-black/15 bg-white/65 text-zinc-800'
        }`}
      >
        {index}
      </span>
    </div>
  );
}
