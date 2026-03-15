/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gfg-primary': '#00a651', // Pure GfG Green
        'gfg-primary-glow': 'rgba(0, 166, 81, 0.4)',
        'gfg-secondary': '#008a43',
        'gfg-dark': '#0a0a0a', // Deepest dark
        'gfg-dark-card': '#141414', // Elevated dark
        'gfg-dark-border': '#262626', // Subtle border
        'gfg-text': '#f4f4f5', // Zinc-100
        'gfg-text-muted': '#a1a1aa', // Zinc-400
        'gfg-light': '#f5f5f5',
        'gfg-light-card': '#ffffff',
        'gfg-light-text': '#333333',
      },
      backgroundImage: {
        'gradient-premium': 'linear-gradient(135deg, #0a0a0a 0%, #141414 100%)',
        'gradient-glow': 'radial-gradient(circle at 50% 50%, rgba(0, 166, 81, 0.1) 0%, transparent 70%)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 166, 81, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 166, 81, 0.4)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
