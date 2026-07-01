/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./src/**/*.{html,js,jsx,ts,tsx}",
    "./index.html"],
  theme: {
    extend: {
      screens:{
        '2xsm': '345px',
        "xsm":"462px"
      },
      colors:{
        purple:{
          300:"#e0e7fe",
          500:"#3e38a7",
          600:"#5046e4"
        },
        dark: {
          bg: "#0f172a",
          card: "#1e293b",
          border: "#334155",
          text: "#f8fafc"
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
