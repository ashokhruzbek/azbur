/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.tsx",
    "./components/**/*.tsx",
  ],
  theme: {
    extend: {
      colors: {
        azbur: {
          red: '#D80000',
          black: '#050505',
          dark: '#121212',
          gray: '#F4F4F5',
          light: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'slow-pan': 'pan 20s linear infinite',
      },
      keyframes: {
        pan: {
          '0%': { transform: 'scale(1.1) translate(0%, 0%)' },
          '50%': { transform: 'scale(1.15) translate(-2%, -2%)' },
          '100%': { transform: 'scale(1.1) translate(0%, 0%)' },
        }
      }
    }
  },
  plugins: [],
}
