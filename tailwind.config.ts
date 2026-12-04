import type { Config } from 'tailwindcss';

// Theme-aware colours read CSS variables (set in app/ui/global.css),
// so every existing gray/white class switches automatically in dark mode.
const themed = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;
const grays = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        '13': 'repeat(13, minmax(0, 1fr))',
      },
      colors: {
        white: themed('white'),
        gray: Object.fromEntries(grays.map((n) => [n, themed(`gray-${n}`)])),
        sky: { 100: themed('sky-100') },
        red: { 50: themed('red-50') },
        blue: {
          400: '#2589FE',
          500: '#0070F3',
          600: '#2F6FEB',
        },
      },
    },
    keyframes: {
      shimmer: {
        '100%': {
          transform: 'translateX(100%)',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
export default config;
