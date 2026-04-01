/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sun-blue': {
          DEFAULT: '#1e3a8a', // Trustworthy Blue
          light: '#3b82f6',
          dark: '#1e1b4b',
        },
        'sun-orange': {
          DEFAULT: '#fb923c', // Energetic Orange
          light: '#fdba74',
          dark: '#ea580c',
        },
        'sun-bg': '#f8fafc',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
