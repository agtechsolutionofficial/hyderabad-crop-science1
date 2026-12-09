/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emerald: { DEFAULT: '#123C2D', 700: '#1B5440', 900: '#0C2A1F' },
        ivory: { DEFAULT: '#F5F1E8', 200: '#EBE5D6' },
        gold: { DEFAULT: '#B69A62', 600: '#9A7F4B' },
        charcoal: '#252A26',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
