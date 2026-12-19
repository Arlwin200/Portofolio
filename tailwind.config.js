/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#070709',
          900: '#0c0c10',
          850: '#131319',
          800: '#1a1a22',
          700: '#2a2a35',
        },
        washi: {
          50: '#faf9f6',
          100: '#f5f3ee',
          200: '#ebe7de',
          300: '#d8d2c5',
        },
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'float-soft': 'floatSoft 7s ease-in-out infinite',
      },
      keyframes: {
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
