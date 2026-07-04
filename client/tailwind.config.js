/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'campus-primary': '#6366F1', // Indigo
        'campus-secondary': '#22D3EE', // Cyan
        'campus-bg-main': '#0F172A',
        'campus-bg-dark': '#0F172A',
        'campus-bg-darker': '#020617',
        'glass-card': 'rgba(30, 41, 59, 0.6)',
        'accent-glow': '#6366F1',
        'text-primary': '#E2E8F0',
        'text-secondary': '#94A3B8',
      },
      backgroundImage: {
        'gradient-liquid': 'linear-gradient(135deg, #0F172A 0%, #020617 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
        'primary-gradient': 'linear-gradient(135deg, #6366F1 0%, #22D3EE 100%)',
      },
      animation: {
        'tilt': 'tilt 10s infinite linear',
        'shimmer': 'shimmer 2s infinite linear',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'tilt': {
          '0%, 50%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(0.5deg)' },
          '75%': { transform: 'rotate(-0.5deg)' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
