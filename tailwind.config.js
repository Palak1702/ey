/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: '#00ffff',
        dark: '#0a0a0a'
      },
      fontFamily: {
        futuristic: ['Poppins', 'sans-serif']
      }
    }
  },
  plugins: []
}
