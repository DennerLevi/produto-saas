/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: { grafite: '#111827', indigo: '#5B5FEF', ciano: '#23C9D4', gelo: '#F4F7FB' },
      fontFamily: { display: ['Sora', 'sans-serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};