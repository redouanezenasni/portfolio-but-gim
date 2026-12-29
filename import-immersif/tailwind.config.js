/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nuit: { DEFAULT: '#10156e', 700: '#1a2190', 500: '#3b4296', 300: '#8489c4' },
        cyan: { DEFAULT: '#ffc21a', deep: '#1c33d6' },
        gris: { DEFAULT: '#EAF0F5', 600: '#D3DEE8' },
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
        titre: ['"Barlow Semi Condensed"', 'Barlow', 'system-ui', 'Arial', 'sans-serif'],
      },
      borderRadius: { carte: '0.75rem' },
    },
  },
  plugins: [],
}
