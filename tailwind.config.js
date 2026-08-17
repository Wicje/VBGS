/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#D4AF37',
          500: '#C5A028',
          600: '#AA820A',
        },
        champagne: {
          50: '#FAF8F5',
          100: '#F5F0E6',
          200: '#E6DBC8',
          300: '#D4C4A8',
        },
        luxury: {
          black: '#0D0D0E',
          charcoal: '#16171A',
          card: '#1F2024',
          border: '#2E3036',
          cream: '#F4F1EA',
          emerald: '#0B2B26',
          burgundy: '#3B1219',
          navy: '#0F172A',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cinzel', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(212, 175, 55, 0.25)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
