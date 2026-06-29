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
        primary: '#EF4444',   // red-500
        danger: '#DC2626',    // red-600
        warning: '#D97706',   // amber-600
        accent: '#7C3AED',    // violet-600
        neutral: '#1E293B',   // slate-800
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
