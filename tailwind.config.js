/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#fcfcfc', // Branco porcelana
        surface: '#f6f5f3',  // Areia/champagne
        primary: '#3a4030', // Verde oliva escuro
        dark: '#1e1f1c', // Carvão
        accent: '#9a8f7c', // Champagne sutil
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        'glass': '0 20px 40px rgba(0, 0, 0, 0.03)',
        'float': '0 30px 60px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
