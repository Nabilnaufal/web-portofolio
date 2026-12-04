/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0b',
        paper: '#dedede',
        acid: '#e6e6e6',
        line: '#2c2c2c',
      },
    },
  },
  plugins: [],
};
