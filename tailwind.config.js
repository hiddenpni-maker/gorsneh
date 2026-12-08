/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#2E7D5B',
          greenLight: '#E8F5EE',
          orange: '#EA7B2D',
          orangeLight: '#FFF3E8',
        }
      }
    },
  },
  plugins: [],
}
