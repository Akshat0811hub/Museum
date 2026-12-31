/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FFFAF7',
        blush: '#FBE4EC',
        rose: '#F3B6CB',
        dusty: '#C97D98',
        berry: '#793D58',
        lavender: '#E8DDF8',
        champagne: '#D6B887',
        cream: '#FFF1E3',
        cocoa: '#49343D',
      },
      fontFamily: {
        editorial: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [],
};
