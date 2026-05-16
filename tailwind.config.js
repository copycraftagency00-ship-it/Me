/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      colors: {
        gold: {
          50:  '#fdf9ee',
          100: '#f9efcc',
          200: '#f2dc94',
          300: '#ebc55c',
          400: '#e4ae32',
          500: '#c9901a',
          600: '#a97014',
          700: '#875213',
          800: '#6e4016',
          900: '#5d3618',
        },
        dark: {
          50:  '#f6f6f7',
          100: '#e2e3e7',
          200: '#c5c7cf',
          300: '#9fa3b0',
          400: '#797e8f',
          500: '#5e6375',
          600: '#4b4f5f',
          700: '#3d404e',
          800: '#2a2c38',
          900: '#1a1b24',
          950: '#0d0e14',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gold-gradient': 'linear-gradient(135deg, #e4ae32 0%, #c9901a 50%, #a97014 100%)',
        'dark-gradient': 'linear-gradient(135deg, #0d0e14 0%, #1a1b24 50%, #2a2c38 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'gold': '0 0 30px rgba(228, 174, 50, 0.3)',
        'gold-lg': '0 0 60px rgba(228, 174, 50, 0.4)',
        'dark': '0 25px 50px rgba(0, 0, 0, 0.5)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.6)',
      },
    },
  },
  plugins: [],
}
