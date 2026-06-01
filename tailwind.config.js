/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          neon: '#21f6d6',
          purple: '#a855f7',
          blue: '#38bdf8',
          indigo: '#6366f1'
        }
      },
      boxShadow: {
        glow: '0 0 18px rgba(34, 211, 238, 0.45), 0 0 40px rgba(168, 85, 247, 0.22)',
        glowSoft: '0 0 12px rgba(34, 211, 238, 0.28)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-10px,0)' }
        },
        pulseGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.25))' },
          '50%': { filter: 'drop-shadow(0 0 16px rgba(34,211,238,0.55))' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};


