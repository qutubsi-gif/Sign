/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        alj: {
          red:     '#CC0000',
          darkred: '#990000',
          gold:    '#C9A84C',
          navy:    '#0A1628',
          slate:   '#1E2D4A',
          steel:   '#2A3F5F',
        },
        brand: {
          toyota:  '#EB0A1E',
          lexus:   '#1A1A1A',
        },
      },
      fontFamily: {
        sans:   ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Noto Kufi Arabic', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':      'fadeIn 0.5s ease-in-out',
        'slide-up':     'slideUp 0.4s ease-out',
        'slide-right':  'slideRight 0.4s ease-out',
        'pulse-slow':   'pulse 3s ease-in-out infinite',
        'count-up':     'countUp 1s ease-out',
      },
      keyframes: {
        fadeIn:     { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp:    { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideRight: { '0%': { transform: 'translateX(-20px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
        countUp:    { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        'glow-red':    '0 0 20px rgba(204,0,0,0.3)',
        'glow-gold':   '0 0 20px rgba(201,168,76,0.3)',
        'glow-green':  '0 0 20px rgba(34,197,94,0.3)',
        'card':        '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
        'card-hover':  '0 10px 30px rgba(0,0,0,0.2), 0 1px 8px rgba(0,0,0,0.1)',
        'glass':       '0 8px 32px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
};
