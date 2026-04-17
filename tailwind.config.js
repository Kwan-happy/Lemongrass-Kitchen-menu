/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf8ed',
          100: '#f9edcc',
          200: '#f2d98a',
          300: '#ecc348',
          400: '#e5b020',
          500: '#c8952a',
          600: '#a67520',
          700: '#855a1b',
          800: '#64431a',
          900: '#4a321a',
        },
      },
      fontFamily: {
        sans: [
          'Noto Sans TC',
          'Noto Sans JP',
          'Noto Sans KR',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
