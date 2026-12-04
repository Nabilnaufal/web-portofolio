/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{vue,js,ts}', './nuxt.config.ts'],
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
