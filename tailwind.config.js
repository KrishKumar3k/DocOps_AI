/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      colors: {
        brand: {
          50: '#F0F7FF',
          100: '#E0EFFF',
          200: '#BAE0FF',
          300: '#7CC5FF',
          400: '#36A2FF',
          500: '#0078F0',
          600: '#005BC4',
          700: '#00479E',
          800: '#003B82',
          900: '#05316B',
          950: '#031E44',
        },
        slate: {
          850: '#151E2E',
          900: '#0F172A',
          950: '#090D16',
        }
      },
    },
  },
  plugins: [],
}
