/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#6366f1',
          600: '#5457e3',
          700: '#4749c8',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(0,0,0,0.2)',
      },
    },
  },
  plugins: [],
}


