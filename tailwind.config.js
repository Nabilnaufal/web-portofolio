/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{vue,js,ts}', './nuxt.config.ts'],
  theme: {
    extend: {
      colors: {
        ink: '#262622',
        paper: '#f4f1e9',
        sheet: '#fbfaf6',
        green: '#185c3d',
        muted: '#6c6a61',
        line: '#d8d3c7',
      },
    },
  },
  plugins: [],
};
