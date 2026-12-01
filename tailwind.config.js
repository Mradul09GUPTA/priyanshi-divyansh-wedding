/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F1E6',
        maroon: { DEFAULT: '#713B35', deep: '#522822' },
        gold: { DEFAULT: '#C7A66A', soft: '#E3CFA2' },
        brown: '#49362D',
        blush: '#EAD7D2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', '"Cormorant Garamond"', 'cursive'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        deva: ['"Tiro Devanagari Hindi"', '"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        royal: '0 18px 50px -18px rgba(113, 59, 53, 0.45)',
      },
    },
  },
  plugins: [],
}
