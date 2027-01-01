/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: '#071930',
        oceanMid: '#0E2A4F',
        oceanLight: '#133B6E',
        navy: '#0B1F3A',
        royal: '#2563EB',
        royalHover: '#1D4ED8',
        iceCanvas: '#EAF3FF',
        coolMist: '#F4F8FF',
        icePreview: '#F0F7FF',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'sans-serif'],
        body: ['"Inter"', '"Noto Sans Devanagari"', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', '"Inter"', 'sans-serif'],
      },
      boxShadow: {
        frosted: '0 12px 40px -12px rgba(14, 42, 79, 0.12)',
        frostedHover: '0 22px 48px -16px rgba(14, 42, 79, 0.18)',
        darkDock: '0 8px 32px rgba(7, 25, 48, 0.25)',
      },
    },
  },
  plugins: [],
};
