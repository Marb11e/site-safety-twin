/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#030d26',
        'tech-blue': '#00d2ff',
        'tech-green': '#00ffc6',
        'nav-bg': '#0a1628'
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(0, 210, 255, 0.5)',
        'glow-green': '0 0 20px rgba(0, 255, 198, 0.5)'
      }
    },
  },
  plugins: [],
}
