/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#021659',
        secondary: '#1ed760',
        danger: '#d73b5c',
        warning: '#fba171',
      }
    },
  },
  plugins: [],
}
