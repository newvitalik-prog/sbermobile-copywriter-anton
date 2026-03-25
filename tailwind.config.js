/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sber: {
          green: '#1D6FE8',
          'green-dark': '#1558c0',
          'green-light': '#e8f0fd',
        },
      },
    },
  },
  plugins: [],
}
