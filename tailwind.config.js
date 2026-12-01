/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        graphite: {
          950: '#090B0C',
          900: '#0E1113',
          850: '#13171A',
          800: '#181D21',
          700: '#232A30',
          600: '#313A42',
        },
        alabaster: {
          50: '#F8F9F7',
          100: '#F1F3EF',
          200: '#E2E6DF',
        },
        accent: {
          emerald: '#10B981',
          lime: '#B6F542',
          deep: '#059669',
        },
      },
      boxShadow: {
        'card-dark': '0 1px 0 0 rgba(255,255,255,0.05) inset, 0 20px 45px -20px rgba(0,0,0,0.65)',
        'card-light': '0 1px 0 0 rgba(255,255,255,0.8) inset, 0 18px 40px -20px rgba(15,23,42,0.12)',
        'glow-emerald': '0 0 40px -10px rgba(16, 185, 129, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 2.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.45' },
          '50%': { transform: 'scale(1.28)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
