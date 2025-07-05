const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: '#3b82f6', // Blue-500
        secondary: '#6366f1', // Indigo-500
        accent: '#f59e0b', // Amber-500
        neutral: {
          light: '#f4f7f6', // Custom light gray for backgrounds
          DEFAULT: '#4b5563', // Gray-600
          dark: '#1f2937',  // Gray-800
        }
      }
    },
  },
  plugins: [],
}
