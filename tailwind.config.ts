import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdfaef',
          100: '#f9f0d0',
          200: '#f2de9b',
          300: '#e9c85e',
          400: '#e0b135',
          DEFAULT: '#C9A84C',
          600: '#b8881d',
          700: '#9a6c18',
          800: '#7d5419',
          900: '#68451a',
          950: '#3c2409',
        },
        dark: {
          DEFAULT: '#0A0A0A',
          50: '#1A1A1A',
          100: '#141414',
          200: '#111111',
          300: '#0D0D0D',
        },
        cream: {
          DEFAULT: '#F8F4ED',
          50: '#FDFCF9',
          100: '#FAF7F2',
          200: '#F2EDE3',
        },
      },
      fontFamily: {
        arabic: ['var(--font-tajawal)', 'Tajawal', 'sans-serif'],
        serif:  ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
        sans:   ['var(--font-tajawal)', 'Tajawal', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E8D49A 50%, #C9A84C 100%)',
        'dark-gradient': 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%)',
        'hero-gradient': 'radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(201,168,76,0.05) 0%, transparent 50%)',
      },
      animation: {
        'fade-up':     'fadeUp 0.6s ease forwards',
        'fade-in':     'fadeIn 0.4s ease forwards',
        'slide-in-right': 'slideInRight 0.4s ease forwards',
        'slide-in-left':  'slideInLeft 0.4s ease forwards',
        'shimmer':     'shimmer 2s linear infinite',
        'float':       'float 6s ease-in-out infinite',
        'pulse-gold':  'pulseGold 2s ease-in-out infinite',
        'ticker':      'ticker 25s linear infinite',
        'rotate-slow': 'rotateSlow 30s linear infinite',
        'countdown':   'countdown 1s ease-in-out',
      },
      keyframes: {
        fadeUp:        { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:        { from: { opacity: '0' }, to: { opacity: '1' } },
        slideInRight:  { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        slideInLeft:   { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
        shimmer:       { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float:         { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseGold:     { '0%,100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.4)' }, '50%': { boxShadow: '0 0 0 8px rgba(201,168,76,0)' } },
        ticker:        { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        rotateSlow:    { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        countdown:     { from: { transform: 'scale(1.2)', opacity: '0' }, to: { transform: 'scale(1)', opacity: '1' } },
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      spacing: { '18': '4.5rem', '88': '22rem', '112': '28rem', '128': '32rem' },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
  future: { hoverOnlyWhenSupported: true },
}

export default config
