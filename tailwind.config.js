/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Ji 900px berjêr: menuya telefonê (barika jêrîn + Menû).
        nav: '900px'
      },
      colors: {
        brand: {
          50: '#E6F0EB',
          100: '#D3E6DC',
          200: '#B5D3C3',
          300: '#8DBBA3',
          400: '#5E9C7E',
          500: '#3E8E6A',
          600: '#2E7558',
          700: '#1F5A45',
          800: '#143D2F',
          900: '#0E2C22'
        },
        sun: {
          50: '#FFF8E6',
          100: '#FCF1D6',
          200: '#F9E2A8',
          300: '#F7CF6B',
          400: '#F2B630',
          500: '#E0A11A',
          600: '#B07A00',
          700: '#7A4E00'
        },
        cream: '#FAF7F2',
        sand: '#E7E0D6',
        ink: '#2B2622',
        muted: '#5E554D',
        kilim: '#C8102E'
      },
      keyframes: {
        // Balona "Dest pê bike" li ser dersa din (wek Duolingo).
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        bob: 'bob 1.4s ease-in-out infinite'
      },
      fontFamily: {
        sans: ['"Noto Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['Nunito', '"Noto Sans"', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
