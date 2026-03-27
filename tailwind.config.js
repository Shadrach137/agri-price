/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'agri-dark': '#1A2E1A',
        'agri-moss': '#97BC62',
        'agri-bg': '#F5F5F0',
        'agri-light': '#D4E8B0',
        'agri-mid': '#2D4A2D',
      },
    },
  },
  plugins: [],
}

