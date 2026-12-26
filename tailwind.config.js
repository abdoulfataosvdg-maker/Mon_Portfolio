/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        slatebg: {
          DEFAULT: '#0A0F16',
          deep: '#070B11',
          surface: '#0F1824',
          card: '#121E2D',
          line: 'rgba(116, 174, 224, 0.18)',
        },
        steel: {
          DEFAULT: '#2A82C9',
          bright: '#56B4F5',
          deep: '#174E7D',
          ice: '#A8D8FF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        waveBreath: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(-12px, 8px, 0) scale(1.03)' },
        },
        heroEnter: {
          '0%': { opacity: '0', transform: 'translate3d(0, 18px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        bracketDraw: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        panelSwitch: {
          '0%': { opacity: '0', transform: 'translate3d(0, 10px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'wave-breath': 'waveBreath 14s ease-in-out infinite',
        'hero-enter': 'heroEnter 0.72s cubic-bezier(0.22, 1, 0.36, 1) both',
        'bracket-draw': 'bracketDraw 0.85s cubic-bezier(0.22, 1, 0.36, 1) both',
        'panel-switch': 'panelSwitch 0.36s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
