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
        primary: '#5B8DEF',
        secondary: '#8FD3C7',
        accent: '#FFD6A5',
        background: '#F7F9FC',
        'background-dark': '#020617',
        text: '#1F2937',
        'text-muted': '#6B7280',
        card: '#FFFFFF',
        'card-dark': '#020617',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)',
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

