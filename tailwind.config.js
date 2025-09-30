/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode:"class",
  theme: {


    fontFamily: {
      "sans": ["Audiowide", "serif"]
    },
    extend: {
      colors: {
        primario: "#034AA6",
        secondario: "#FF844B",

        //dark mode
        terziario: "#796AD9",
        
      }
    },
  },
  plugins: [],
}

