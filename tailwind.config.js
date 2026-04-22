/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1a1a1a',
        graphite: '#2a2a2a',
        'graphite-light': '#3a3a3a',
        neon: '#ff3366',
        electric: '#00ccff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'showroom-gradient': 'linear-gradient(135deg, rgba(42,42,42,1) 0%, rgba(26,26,26,1) 100%)',
        'metallic-glow': 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 0%, rgba(0, 0, 0, 0) 50%)'
      }
    },
  },
  plugins: [],
}
