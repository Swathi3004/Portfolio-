/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#060816',
        panel: '#111827',
        accent: '#6ee7b7',
        glow: '#8b5cf6',
      },
      boxShadow: {
        neon: '0 0 25px rgba(110, 231, 183, 0.2)',
      },
    },
  },
  plugins: [],
};
