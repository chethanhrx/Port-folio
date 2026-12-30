/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F1EBDD',
        ink: '#201F1B',
        beige: '#C7BDA8',
        burgundy: '#762F2C',
        aged: '#DED4C1',
        desk: '#181612',
      },
      fontFamily: {
        masthead: ['"UnifrakturMaguntia"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Bodoni Moda"', '"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
