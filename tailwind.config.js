/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        forest:  '#2D6A4F',
        leaf:    '#40916C',
        sage:    '#52B788',
        mint:    '#B7E4C7',
        cream:   '#FAFDF7',
        earth:   '#8B5E3C',
        bark:    '#5C4033',
        soil:    '#3E2723',
        sky:     '#E8F5E9',
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};
