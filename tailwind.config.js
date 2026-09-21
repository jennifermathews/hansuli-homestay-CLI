/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7f2',
          100: '#dceee1',
          200: '#bbddc6',
          300: '#8ec5a1',
          400: '#5ea878',
          500: '#3d8b59',
          600: '#2d7046',
          700: '#1a3c2a',
          800: '#1a3c2a',
          900: '#0f2318',
          950: '#081410',
        },
        earth: {
          50: '#fdf8f0',
          100: '#f9edda',
          200: '#f2d8b4',
          300: '#e9bd84',
          400: '#df9c52',
          500: '#d68332',
          600: '#c76b27',
          700: '#a55222',
          800: '#854222',
          900: '#6c381e',
          950: '#3a1b0e',
        },
        cream: {
          50: '#fefdf8',
          100: '#fcf9ee',
          200: '#f8f1d8',
          300: '#f2e5b8',
          400: '#ebd48e',
          500: '#e2c06a',
        },
        warm: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#eee4d4',
          300: '#e3d2b8',
          400: '#d4b794',
          500: '#c49d74',
        },
      },
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.4s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
