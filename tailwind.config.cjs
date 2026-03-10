/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Gensan Psych Brand Colors - Green/Teal Theme
        primary: {
          DEFAULT: '#0D7377', // Deep teal (main brand color)
          50: '#E6F5F5',
          100: '#CCEBEB',
          200: '#99D7D7',
          300: '#66C3C3',
          400: '#33AFAF',
          500: '#0D7377', // Main
          600: '#0A5C5F',
          700: '#074548',
          800: '#052E30',
          900: '#021718',
        },
        secondary: {
          DEFAULT: '#14A085', // Lighter teal
          50: '#E8F8F5',
          100: '#D1F1EB',
          200: '#A3E3D7',
          300: '#75D5C3',
          400: '#47C7AF',
          500: '#14A085', // Main
          600: '#10806A',
          700: '#0C604F',
          800: '#084035',
          900: '#04201A',
        },
        accent: {
          DEFAULT: '#F4A261', // Warm coral/orange
          50: '#FDF5ED',
          100: '#FAEBDB',
          200: '#F5D7B7',
          300: '#F0C393',
          400: '#EBAF6F',
          500: '#F4A261', // Main
          600: '#C3824E',
          700: '#92623A',
          800: '#614126',
          900: '#312113',
        },
        // Neutral colors
        background: {
          DEFAULT: '#F0F7F4', // Light sage/mint
          dark: '#0F172A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E293B',
        },
        text: {
          DEFAULT: '#1F2937',
          muted: '#64748B',
          dark: '#F1F5F9',
        },
        // Utility colors
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(13, 115, 119, 0.08)',
        glow: '0 0 20px rgba(13, 115, 119, 0.15)',
      },
      spacing: {
        '68': '17rem',
      },
      width: {
        '68': '17rem',
      },
    },
  },
  plugins: [],
};
