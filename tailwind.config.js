/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crypto: {
          primary: '#00D4AA',
          secondary: '#FF6B35',
          accent: '#FFD700',
          dark: '#1A1A2E',
          darker: '#16213E',
          light: '#E8F5E8',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444'
        }
      },
      fontFamily: {
        'crypto': ['Orbitron', 'monospace'],
        'sans': ['Inter', 'sans-serif']
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00D4AA' },
          '100%': { boxShadow: '0 0 20px #00D4AA, 0 0 30px #00D4AA' }
        }
      }
    },
  },
  plugins: [],
}
