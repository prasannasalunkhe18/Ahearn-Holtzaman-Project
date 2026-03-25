import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#8B1A1A',
          'dark-red': '#6B0000',
          black: '#0F0F0F',
          'near-black': '#1A1A1A',
          white: '#FFFFFF',
          'light-gray': '#F5F4F0',
          amber: '#D48B30',
          green: '#2D6A2D',
        },
      },
      fontFamily: {
        heading: ['var(--font-barlow-condensed)', 'sans-serif'],
        body: ['var(--font-ibm-plex-sans)', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'pulse-ring': 'pulseRing 3s ease-in-out infinite',
        'smoke-drift': 'smokeDrift 20s ease-in-out infinite',
        'smoke-drift-reverse': 'smokeDrift 25s ease-in-out infinite reverse',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'slide-in-up': 'slideInUp 0.5s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'border-rotate': 'borderRotate 4s linear infinite',
        'orb-float': 'orbFloat 20s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        pulseRing: {
          '0%, 100%': { transform: 'scale(0.95)', opacity: '0.7' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
        },
        smokeDrift: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-20px, 10px) scale(0.95)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
        borderRotate: {
          from: { '--border-angle': '0deg' },
          to: { '--border-angle': '360deg' },
        },
        orbFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.7' },
          '25%': { transform: 'translate(30px, -40px) scale(1.1)', opacity: '0.9' },
          '50%': { transform: 'translate(-20px, 20px) scale(0.95)', opacity: '0.6' },
          '75%': { transform: 'translate(40px, 10px) scale(1.05)', opacity: '0.8' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'smoke-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'smoke-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
